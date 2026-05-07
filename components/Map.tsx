'use client';

import { useEffect, useRef } from 'react';
import Map from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import VectorLayer from 'ol/layer/Vector';
import ImageLayer from 'ol/layer/Image';
import VectorSource from 'ol/source/Vector';
import XYZ from 'ol/source/XYZ';
import ImageStatic from 'ol/source/ImageStatic';
import Feature from 'ol/Feature';
import type { Geometry } from 'ol/geom';
import Point from 'ol/geom/Point';
import { fromLonLat } from 'ol/proj';
import { Style, Icon, Fill, Stroke, Text } from 'ol/style';
import { defaults as defaultControls } from 'ol/control';
import GeoJSON from 'ol/format/GeoJSON';
import countriesData from '@/data/countries.json';
import 'ol/ol.css';

export default function MapComponent() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<Map | null>(null);
  const shapeLayerRef = useRef<VectorLayer<VectorSource> | null>(null);
  const vectorSourceRef = useRef<VectorSource | null>(null);
  const labelFieldRef = useRef<string>('');
  const imageLayersRef = useRef<ImageLayer<ImageStatic>[]>([]);
  const selectedFeatureRef = useRef<Feature<Geometry> | null>(null);
  const hoveredFeatureRef = useRef<Feature<Geometry> | null>(null);
  const fullExtentRef = useRef<number[] | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Create Google Hybrid base layer
    const googleHybridLayer = new TileLayer({
      source: new XYZ({
        url: 'https://mt0.google.com/vt/lyrs=y&hl=en&x={x}&y={y}&z={z}',
        maxZoom: 18,
      }),
    });

    // Create country flag features
    const flagFeatures = countriesData.map((country) => {
      const feature = new Feature({
        geometry: new Point(fromLonLat(country.coords)),
        name: country.name,
        iso: country.iso,
      });
      return feature;
    });

    const flagSource = new VectorSource({ features: flagFeatures });

    const flagLayer = new VectorLayer({
      source: flagSource,
      style: (feature) => {
        const iso = feature.get('iso') as string;
        const flagUrl = `https://flagcdn.com/48x36/${iso.toLowerCase()}.png`;
        return new Style({
          image: new Icon({
            src: flagUrl,
            scale: 0.6,
            crossOrigin: 'anonymous',
            anchor: [0.5, 0.5],
            anchorXUnits: 'fraction',
            anchorYUnits: 'fraction',
          }),
        });
      },
      minZoom: 3,
      maxZoom: 7,
    });

    const map = new Map({
      target: mapRef.current,
      layers: [googleHybridLayer, flagLayer],
      view: new View({
        center: fromLonLat([0, 0]),
        zoom: 2,
        maxZoom: 18,
      }),
      controls: defaultControls({ zoom: true, rotate: false }),
    });

    mapInstanceRef.current = map;

    // Hover highlight + pointer cursor
    map.on('pointermove', (e) => {
      if (!shapeLayerRef.current) return;

      const hovered = map.forEachFeatureAtPixel(
        e.pixel,
        (f) => f as Feature<Geometry>,
        { layerFilter: (l) => l === shapeLayerRef.current }
      ) ?? null;

      if (hovered !== hoveredFeatureRef.current) {
        hoveredFeatureRef.current = hovered;
        shapeLayerRef.current.changed();
      }
      (map.getTargetElement() as HTMLElement).style.cursor = hovered ? 'pointer' : '';
    });

    // Click to zoom into a polygon; click the same polygon again to zoom back out
    map.on('singleclick', (e) => {
      if (!shapeLayerRef.current || !fullExtentRef.current) return;

      const clicked = map.forEachFeatureAtPixel(
        e.pixel,
        (f) => f as Feature<Geometry>,
        { layerFilter: (l) => l === shapeLayerRef.current }
      ) ?? null;

      if (clicked && clicked === selectedFeatureRef.current) {
        // Same polygon clicked — zoom back out to full extent
        selectedFeatureRef.current = null;
        shapeLayerRef.current.changed();
        map.getView().fit(fullExtentRef.current, { padding: [50, 50, 50, 50], duration: 600 });
      } else if (clicked) {
        // New polygon clicked — zoom to its extent
        selectedFeatureRef.current = clicked;
        shapeLayerRef.current.changed();
        const geom = clicked.getGeometry();
        if (geom) {
          map.getView().fit(geom.getExtent(), { padding: [80, 80, 80, 80], duration: 600, maxZoom: 18 });
        }
      } else {
        // Clicked empty space — zoom back out if something was selected
        if (selectedFeatureRef.current) {
          selectedFeatureRef.current = null;
          shapeLayerRef.current.changed();
          map.getView().fit(fullExtentRef.current, { padding: [50, 50, 50, 50], duration: 600 });
        }
      }
    });

    // Helper: remove all PNG overlay layers
    const clearImageLayers = (currentMap: Map) => {
      imageLayersRef.current.forEach((layer) => currentMap.removeLayer(layer));
      imageLayersRef.current = [];
    };

    // Load shapefile GeoJSON for a partner and render polygon outlines
    const loadPartnerShape = async (partner: string) => {
      if (!mapInstanceRef.current) return;
      const currentMap = mapInstanceRef.current;

      if (shapeLayerRef.current) {
        currentMap.removeLayer(shapeLayerRef.current);
        shapeLayerRef.current = null;
      }
      clearImageLayers(currentMap);
      vectorSourceRef.current = null;
      labelFieldRef.current = '';
      selectedFeatureRef.current = null;
      hoveredFeatureRef.current = null;
      fullExtentRef.current = null;

      if (!partner) return;

      try {
        const res = await fetch(`/api/shapefile/${encodeURIComponent(partner)}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const geojson = await res.json();
        const labelField: string = geojson.polygon_id ?? '';

        const vectorSource = new VectorSource({
          features: new GeoJSON().readFeatures(geojson, {
            featureProjection: 'EPSG:3857',
          }),
        });

        vectorSourceRef.current = vectorSource;
        labelFieldRef.current = labelField;

        const vectorLayer = new VectorLayer({
          source: vectorSource,
          zIndex: 20,
          style: (feature) => {
            const isSelected = feature === selectedFeatureRef.current;
            const isHovered = !isSelected && feature === hoveredFeatureRef.current;
            const label = labelField ? String(feature.get(labelField) ?? '') : '';
            return new Style({
              stroke: new Stroke({
                color: isSelected ? '#ffff00' : '#ff0000',
                width: isSelected ? 3 : 2,
              }),
              fill: new Fill({
                color: isSelected
                  ? 'rgba(255, 255, 0, 0.15)'
                  : isHovered
                  ? 'rgba(255, 255, 255, 0.15)'
                  : 'rgba(255, 0, 0, 0)',
              }),
              text: new Text({
                text: label,
                font: 'bold 14px sans-serif',
                fill: new Fill({ color: '#000' }),
                stroke: new Stroke({ color: '#fff', width: 3 }),
              }),
            });
          },
        });

        currentMap.addLayer(vectorLayer);
        shapeLayerRef.current = vectorLayer;

        const extent = vectorSource.getExtent();
        fullExtentRef.current = extent;
        if (extent) {
          currentMap.getView().fit(extent, { padding: [50, 50, 50, 50], duration: 1000 });
        }
      } catch (err) {
        console.error('Failed to load shapefile for', partner, err);
      }
    };

    // Overlay product PNGs on their matching polygons
    const loadProductImages = async (detail: {
      partner: string;
      date: string;
      product: string;
    }) => {
      if (!mapInstanceRef.current) return;
      const currentMap = mapInstanceRef.current;

      clearImageLayers(currentMap);

      if (!detail.product || !detail.partner || !detail.date) return;
      if (!vectorSourceRef.current) return;

      try {
        const res = await fetch(
          `/api/images/${encodeURIComponent(detail.partner)}` +
            `/${encodeURIComponent(detail.date)}` +
            `/${encodeURIComponent(detail.product)}`
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const images: { label: string; url: string }[] = await res.json();

        const features = vectorSourceRef.current.getFeatures();
        const lf = labelFieldRef.current;

        for (const img of images) {
          // Match label, accounting for Python's space→underscore in filenames
          const feature = features.find(
            (f) => String(f.get(lf) ?? '').replace(/ /g, '_') === img.label
          );
          if (!feature?.getGeometry()) continue;

          const extent = feature.getGeometry()!.getExtent();

          const imageLayer = new ImageLayer({
            source: new ImageStatic({
              url: img.url,
              imageExtent: extent,
              crossOrigin: 'anonymous',
            }),
            zIndex: 10,
            opacity: 1,
          });

          currentMap.addLayer(imageLayer);
          imageLayersRef.current.push(imageLayer);
        }
      } catch (err) {
        console.error('Failed to load product images:', err);
      }
    };

    const handleLoadPartner = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      loadPartnerShape(customEvent.detail);
    };

    const handleLoadProduct = (event: Event) => {
      const customEvent = event as CustomEvent<{
        partner: string;
        date: string;
        product: string;
      }>;
      loadProductImages(customEvent.detail);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('loadPartner', handleLoadPartner as EventListener);
      window.addEventListener('loadProduct', handleLoadProduct as EventListener);
    }

    return () => {
      map.setTarget(undefined);
      if (typeof window !== 'undefined') {
        window.removeEventListener('loadPartner', handleLoadPartner as EventListener);
        window.removeEventListener('loadProduct', handleLoadProduct as EventListener);
      }
    };
  }, []);

  return <div ref={mapRef} className="w-full h-full map-container" />;
}
