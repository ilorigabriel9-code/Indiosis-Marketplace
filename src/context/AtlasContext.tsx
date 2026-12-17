import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import {
  AtlasActiveView,
  SelectedEntity,
  MaterialCategory,
  ClimateHazardType,
} from '../data/atlasTypes';
import { GLOBAL_NODES, GLOBAL_MATERIAL_FLOWS, GlobalAtlasNode } from '../data/atlasGlobalData';
import {
  LAGOS_LGAS,
  LAGOS_ESTATES,
  LAGOS_FACILITIES,
  LAGOS_SYMBIOSIS_EXCHANGES,
  LAGOS_CLIMATE_HAZARDS,
} from '../data/lagosAtlasData';

interface ActiveLayersState {
  infrastructure: boolean;
  flows: boolean;
  climate: boolean;
  symbiosis: boolean;
}

interface FlyToTarget {
  lat: number;
  lng: number;
  zoom?: number;
  timestamp: number;
}

interface AtlasContextValue {
  // Views
  activeView: AtlasActiveView;
  setActiveView: (view: AtlasActiveView) => void;

  // Selected Entities
  selectedEntity: SelectedEntity | null;
  selectEntity: (entity: SelectedEntity | null) => void;
  comparisonEntity: SelectedEntity | null;
  selectComparisonEntity: (entity: SelectedEntity | null) => void;
  isComparisonMode: boolean;
  setIsComparisonMode: (mode: boolean) => void;

  // Layer Toggles
  activeLayers: ActiveLayersState;
  toggleLayer: (layer: keyof ActiveLayersState) => void;
  setLayerState: (layer: keyof ActiveLayersState, active: boolean) => void;

  // Filters
  selectedMaterialCategory: MaterialCategory | 'all';
  setSelectedMaterialCategory: (cat: MaterialCategory | 'all') => void;
  selectedClimateHazard: ClimateHazardType | 'all';
  setSelectedClimateHazard: (hazard: ClimateHazardType | 'all') => void;
  selectedSymbiosisStatus: 'all' | 'active_verified' | 'reported_pilot' | 'proposed_opportunity';
  setSelectedSymbiosisStatus: (status: 'all' | 'active_verified' | 'reported_pilot' | 'proposed_opportunity') => void;
  selectedProvenanceFilter: 'all' | 'verified_only' | 'reported_plus' | 'modelled_only';
  setSelectedProvenanceFilter: (filter: 'all' | 'verified_only' | 'reported_plus' | 'modelled_only') => void;

  // Search & Navigation
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  flyToTarget: FlyToTarget | null;
  focusOnCoordinates: (lat: number, lng: number, zoom?: number) => void;
  resetAtlasView: () => void;

  // Search results
  searchResults: Array<{
    type: 'node' | 'facility' | 'estate' | 'lga' | 'flow';
    id: string;
    title: string;
    subtitle: string;
    lat: number;
    lng: number;
    raw: any;
  }>;
}

const AtlasContext = createContext<AtlasContextValue | undefined>(undefined);

export const AtlasProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeView, setActiveView] = useState<AtlasActiveView>('listings');
  
  // Default selected entity is Lagos Node
  const [selectedEntity, setSelectedEntity] = useState<SelectedEntity | null>(() => ({
    type: 'node',
    id: 'lagos',
    data: GLOBAL_NODES[0],
  }));

  const [comparisonEntity, setComparisonEntity] = useState<SelectedEntity | null>(() => ({
    type: 'node',
    id: 'kalundborg',
    data: GLOBAL_NODES[1],
  }));

  const [isComparisonMode, setIsComparisonMode] = useState<boolean>(false);

  const [activeLayers, setActiveLayers] = useState<ActiveLayersState>({
    infrastructure: true,
    flows: true,
    climate: true,
    symbiosis: true,
  });

  const [selectedMaterialCategory, setSelectedMaterialCategory] = useState<MaterialCategory | 'all'>('all');
  const [selectedClimateHazard, setSelectedClimateHazard] = useState<ClimateHazardType | 'all'>('all');
  const [selectedSymbiosisStatus, setSelectedSymbiosisStatus] = useState<
    'all' | 'active_verified' | 'reported_pilot' | 'proposed_opportunity'
  >('all');
  const [selectedProvenanceFilter, setSelectedProvenanceFilter] = useState<
    'all' | 'verified_only' | 'reported_plus' | 'modelled_only'
  >('all');

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [flyToTarget, setFlyToTarget] = useState<FlyToTarget | null>(null);

  const toggleLayer = useCallback((layer: keyof ActiveLayersState) => {
    setActiveLayers((prev) => ({ ...prev, [layer]: !prev[layer] }));
  }, []);

  const setLayerState = useCallback((layer: keyof ActiveLayersState, active: boolean) => {
    setActiveLayers((prev) => ({ ...prev, [layer]: active }));
  }, []);

  const focusOnCoordinates = useCallback((lat: number, lng: number, zoom?: number) => {
    setFlyToTarget({ lat, lng, zoom, timestamp: Date.now() });
  }, []);

  const selectEntity = useCallback((entity: SelectedEntity | null) => {
    setSelectedEntity(entity);
    if (entity) {
      if (entity.data?.lat && entity.data?.lng) {
        focusOnCoordinates(entity.data.lat, entity.data.lng);
      } else if (entity.data?.fromCoords) {
        focusOnCoordinates(entity.data.fromCoords[0], entity.data.fromCoords[1]);
      }
    }
  }, [focusOnCoordinates]);

  const selectComparisonEntity = useCallback((entity: SelectedEntity | null) => {
    setComparisonEntity(entity);
  }, []);

  const resetAtlasView = useCallback(() => {
    setSearchQuery('');
    setSelectedMaterialCategory('all');
    setSelectedClimateHazard('all');
    setSelectedSymbiosisStatus('all');
    setActiveLayers({
      infrastructure: true,
      flows: true,
      climate: true,
      symbiosis: true,
    });
    // Default focus back to Lagos
    setSelectedEntity({
      type: 'node',
      id: 'lagos',
      data: GLOBAL_NODES[0],
    });
    focusOnCoordinates(6.5244, 3.3792, 13.5);
  }, [focusOnCoordinates]);

  // Unified Search Index across all layers
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    const results: Array<{
      type: 'node' | 'facility' | 'estate' | 'lga' | 'flow';
      id: string;
      title: string;
      subtitle: string;
      lat: number;
      lng: number;
      raw: any;
    }> = [];

    // 1. Global nodes
    GLOBAL_NODES.forEach((n) => {
      if (
        n.name.toLowerCase().includes(q) ||
        n.city.toLowerCase().includes(q) ||
        n.country.toLowerCase().includes(q) ||
        n.keyIndustries.some((ind) => ind.toLowerCase().includes(q))
      ) {
        results.push({
          type: 'node',
          id: n.id,
          title: n.name,
          subtitle: `${n.city}, ${n.country} · ${n.category.toUpperCase()} NODE`,
          lat: n.lat,
          lng: n.lng,
          raw: n,
        });
      }
    });

    // 2. Lagos Facilities
    LAGOS_FACILITIES.forEach((f) => {
      if (
        f.name.toLowerCase().includes(q) ||
        f.operatorName.toLowerCase().includes(q) ||
        f.address.toLowerCase().includes(q) ||
        f.primaryProducts.some((p) => p.toLowerCase().includes(q)) ||
        f.primaryByproducts.some((b) => b.toLowerCase().includes(q))
      ) {
        results.push({
          type: 'facility',
          id: f.id,
          title: f.name,
          subtitle: `${f.city} · ${f.sector.replace('_', ' ').toUpperCase()} FACILITY`,
          lat: f.lat,
          lng: f.lng,
          raw: f,
        });
      }
    });

    // 3. Lagos Estates
    LAGOS_ESTATES.forEach((e) => {
      if (
        e.name.toLowerCase().includes(q) ||
        e.city?.toLowerCase().includes(q) ||
        e.keySectors.some((s) => s.toLowerCase().includes(q))
      ) {
        results.push({
          type: 'estate',
          id: e.id,
          title: e.name,
          subtitle: `${e.city || 'Lagos'} · INDUSTRIAL ESTATE (${e.activeFacilitiesCount} sites)`,
          lat: e.lat,
          lng: e.lng,
          raw: e,
        });
      }
    });

    // 4. Lagos LGAs
    LAGOS_LGAS.forEach((lga) => {
      if (
        lga.name.toLowerCase().includes(q) ||
        lga.drainageBasin.toLowerCase().includes(q)
      ) {
        results.push({
          type: 'lga',
          id: lga.id,
          title: lga.name,
          subtitle: `Lagos State · Administrative LGA · Pop: ${lga.populationEst}`,
          lat: lga.lat,
          lng: lga.lng,
          raw: lga,
        });
      }
    });

    // 5. Global Material Flows
    GLOBAL_MATERIAL_FLOWS.forEach((flow) => {
      if (
        flow.label.toLowerCase().includes(q) ||
        flow.materialName.toLowerCase().includes(q) ||
        flow.fromName.toLowerCase().includes(q) ||
        flow.toName.toLowerCase().includes(q)
      ) {
        results.push({
          type: 'flow',
          id: flow.id,
          title: flow.label,
          subtitle: `${flow.fromName} → ${flow.toName} (${flow.quantityEst})`,
          lat: flow.fromCoords[0],
          lng: flow.fromCoords[1],
          raw: flow,
        });
      }
    });

    return results.slice(0, 10);
  }, [searchQuery]);

  return (
    <AtlasContext.Provider
      value={{
        activeView,
        setActiveView,
        selectedEntity,
        selectEntity,
        comparisonEntity,
        selectComparisonEntity,
        isComparisonMode,
        setIsComparisonMode,
        activeLayers,
        toggleLayer,
        setLayerState,
        selectedMaterialCategory,
        setSelectedMaterialCategory,
        selectedClimateHazard,
        setSelectedClimateHazard,
        selectedSymbiosisStatus,
        setSelectedSymbiosisStatus,
        selectedProvenanceFilter,
        setSelectedProvenanceFilter,
        searchQuery,
        setSearchQuery,
        flyToTarget,
        focusOnCoordinates,
        resetAtlasView,
        searchResults,
      }}
    >
      {children}
    </AtlasContext.Provider>
  );
};

export const useAtlas = () => {
  const context = useContext(AtlasContext);
  if (!context) {
    throw new Error('useAtlas must be used within an AtlasProvider');
  }
  return context;
};

export const useOptionalAtlas = () => {
  return useContext(AtlasContext);
};
