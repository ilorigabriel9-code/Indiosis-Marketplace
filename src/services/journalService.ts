import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
} from 'firebase/firestore';
import { db, publicDb } from '../firebase/config';
import { handleFirestoreError, OperationType } from '../firebase/errorHandling';
import {
  VideoItem,
  FilmSeriesItem,
  EpisodeItem,
  FieldNoteItem,
  JournalContent,
  ContentType,
  ContentStatus,
} from '../types/journal';

// Curated Seed Data for Initial Bootstrapping
export const INITIAL_JOURNAL_CONTENT: {
  videos: VideoItem[];
  filmSeries: FilmSeriesItem[];
  episodes: EpisodeItem[];
  fieldNotes: FieldNoteItem[];
} = {
  videos: [
    {
      id: 'vid-lagos-industrial-metabolism',
      type: 'video',
      title: 'Mapping Industrial Metabolism in Lagos: Material Cascades & Heat Loops',
      slug: 'mapping-lagos-industrial-metabolism',
      description:
        'A technical breakdown of thermal loss and raw material flows across the Ikeja Industrial Estate. We investigate how colocated beverage processing and paper packaging plants can establish secondary heat exchange and fiber recirculation.',
      platform: 'youtube',
      originalUrl: 'https://www.youtube.com/watch?v=ScMzIvxBSi4',
      embedUrl: 'https://www.youtube-nocookie.com/embed/ScMzIvxBSi4?rel=0&modestbranding=1',
      videoId: 'ScMzIvxBSi4',
      thumbnail: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
      publicationDate: 'October 18, 2026',
      tags: ['Industrial Ecology', 'Lagos', 'Thermodynamics', 'Material Flow Analysis'],
      transcript:
        '00:00 — Overview of West African industrial clusters.\n02:15 — The thermodynamic boundary of standalone factories.\n05:40 — Constructing the secondary steam exchanger topology.\n09:20 — Economic incentives for shared utility conveyance.',
      featured: true,
      status: 'published',
      authorId: 'system_curator',
      authorEmail: 'iloritolulope02@gmail.com',
      createdAt: '2026-10-18T10:00:00.000Z',
      updatedAt: '2026-10-18T10:00:00.000Z',
    },
    {
      id: 'vid-bio-conscious-materials-lecture',
      type: 'video',
      title: 'Bio-Conscious Design: Displacing Petro-Composites with Agricultural Residues',
      slug: 'bio-conscious-materials-lecture',
      description:
        'Keynote lecture detailing how cassava peelings, palm kernel shells, and mycelium substrates can be compounded into high-durability transit packaging.',
      platform: 'vimeo',
      originalUrl: 'https://vimeo.com/76979871',
      embedUrl: 'https://player.vimeo.com/video/76979871?dnt=1&app_id=122963',
      videoId: '76979871',
      thumbnail: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
      publicationDate: 'September 24, 2026',
      tags: ['Bio-conscious Design', 'Agricultural Waste', 'Packaging', 'Circularity'],
      transcript:
        '00:00 — Introduction to botanical structural hierarchy.\n04:30 — Tensile strength comparison of cassava starch polymer matrices.\n11:15 — Biodegradation benchmarks in tropical soil conditions.',
      featured: false,
      status: 'published',
      authorId: 'system_curator',
      authorEmail: 'iloritolulope02@gmail.com',
      createdAt: '2026-09-24T14:30:00.000Z',
      updatedAt: '2026-09-24T14:30:00.000Z',
    },
  ],
  filmSeries: [
    {
      id: 'series-regenerative-foundries',
      type: 'film_series',
      title: 'Regenerative Foundries: The Anatomy of African Industrial Renewal',
      slug: 'regenerative-foundries',
      synopsis:
        'A multi-part documentary film series examining the grassroots engineers, scrap metal aggregators, and small-scale smelters turning obsolete industrial hardware into the infrastructure of tomorrow.',
      coverArtwork: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
      trailerUrl: 'https://www.youtube.com/watch?v=EngW7tLk6R8',
      trailerEmbedUrl: 'https://www.youtube-nocookie.com/embed/EngW7tLk6R8?rel=0&modestbranding=1',
      seasonInfo: 'Season 1 (3 Episodes)',
      tags: ['Documentary', 'Industrial Symbiosis', 'Manufacturing', 'West Africa'],
      status: 'published',
      publicationDate: 'August 12, 2026',
      featured: true,
      authorId: 'system_curator',
      authorEmail: 'iloritolulope02@gmail.com',
      createdAt: '2026-08-12T09:00:00.000Z',
      updatedAt: '2026-08-12T09:00:00.000Z',
    },
  ],
  episodes: [
    {
      id: 'ep-01-the-scrap-corridors',
      type: 'episode',
      seriesId: 'series-regenerative-foundries',
      seriesSlug: 'regenerative-foundries',
      title: 'Episode 1: The Scrap Corridors of Alaba',
      slug: 'the-scrap-corridors-of-alaba',
      episodeNumber: 1,
      seasonNumber: 1,
      synopsis:
        'Tracing the secondary copper, aluminum, and brass supply chains from consumer electronics reclamation through manual sorting depots in Lagos.',
      transcript:
        'A cinematic journey into the informal recovery networks that process over 60,000 metric tons of non-ferrous metals annually without state subsidy.',
      thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
      runtime: '14 min',
      videoSourceType: 'embed',
      externalUrl: 'https://www.youtube.com/watch?v=EngW7tLk6R8',
      embedUrl: 'https://www.youtube-nocookie.com/embed/EngW7tLk6R8?rel=0&modestbranding=1',
      releaseDate: 'August 12, 2026',
      tags: ['Scrap Metals', 'Alaba Market', 'Informal Recovery'],
      status: 'published',
      nextEpisodeSlug: 'the-electric-furnace',
      authorId: 'system_curator',
      authorEmail: 'iloritolulope02@gmail.com',
      createdAt: '2026-08-12T09:30:00.000Z',
      updatedAt: '2026-08-12T09:30:00.000Z',
    },
    {
      id: 'ep-02-the-electric-furnace',
      type: 'episode',
      seriesId: 'series-regenerative-foundries',
      seriesSlug: 'regenerative-foundries',
      title: 'Episode 2: The Electric Arc & The Crucible',
      slug: 'the-electric-furnace',
      episodeNumber: 2,
      seasonNumber: 1,
      synopsis:
        'Inside an electric induction foundry converting post-consumer automotive pistons into high-tensile structural bolts.',
      transcript:
        'Exploring the metallurgical purity and energy consumption profile of mini-mills operating on localized microgrids.',
      thumbnail: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80',
      runtime: '18 min',
      videoSourceType: 'embed',
      externalUrl: 'https://www.youtube.com/watch?v=EngW7tLk6R8',
      embedUrl: 'https://www.youtube-nocookie.com/embed/EngW7tLk6R8?rel=0&modestbranding=1',
      releaseDate: 'August 26, 2026',
      tags: ['Electric Arc', 'Foundry', 'Circular Metallurgy'],
      status: 'published',
      previousEpisodeSlug: 'the-scrap-corridors-of-alaba',
      authorId: 'system_curator',
      authorEmail: 'iloritolulope02@gmail.com',
      createdAt: '2026-08-26T10:00:00.000Z',
      updatedAt: '2026-08-26T10:00:00.000Z',
    },
  ],
  fieldNotes: [
    {
      id: 'note-thermodynamics-of-informal-recycling',
      type: 'field_note',
      title: 'Field Note #07: Thermodynamic Boundaries of Lagos Polymer Reclamation',
      slug: 'thermodynamics-of-lagos-polymer-reclamation',
      excerpt:
        'Why mechanical recycling alone cannot resolve post-consumer polyethylene build-up without addressing polymer chain scission and thermal degradation across repeated extrusions.',
      body: `## The Polymer Degradation Dilemma

In West African urban centers, informal waste reclaimers collect thousands of tonnes of high-density polyethylene (HDPE) and low-density polyethylene (LDPE) daily. However, an unaddressed thermodynamic limit exists in mechanical recycling:

1. **Thermal Scission**: Every mechanical re-extrusion cuts polymer chains, lowering melt-flow index and tensile resilience.
2. **Contamination Penalty**: Post-consumer washing utilizes scarce potable water unless closed-loop flocculation filtration is integrated into the wash tanks.
3. **Downcycling Destiny**: By cycle three, HDPE bottles become cruder drainage pipes or non-structural pavers, eventually reaching an unrecyclable dead end.

### Systemic Interventions Required

Rather than celebrating downstream collection volume in isolation, circular policy must incentivize:
- **Mono-material standardization** in regional fast-moving consumer goods (FMCG).
- **Secondary additive blending** to repolymerize severed molecular chains during granulation.
- **Cascaded re-use applications** that match material strength decay to non-critical architectural functions.`,
      coverImage: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=80',
      readingTime: '5 min read',
      tags: ['Polymers', 'Thermodynamics', 'Mechanical Recycling', 'Field Notes'],
      publicationDate: 'October 04, 2026',
      featured: true,
      status: 'published',
      authorId: 'system_curator',
      authorEmail: 'iloritolulope02@gmail.com',
      createdAt: '2026-10-04T12:00:00.000Z',
      updatedAt: '2026-10-04T12:00:00.000Z',
    },
    {
      id: 'note-symbiosis-incentives-nigeria',
      type: 'field_note',
      title: 'Field Note #06: Economic Architecture for Industrial Symbiosis',
      slug: 'economic-architecture-for-industrial-symbiosis',
      excerpt:
        'Analyzing contractual structures between adjacent factories that exchange secondary gypsum, low-pressure steam, and organic effluents.',
      body: `## The Incentive Barrier to Industrial Symbiosis

Physical proximity between manufacturing facilities is necessary but insufficient. Why do co-located factories fail to exchange by-products even when the thermodynamic fit is obvious?

### 1. The Risk Asymmetry
A plant manager evaluated on production uptime will not risk boiler downtime to ingest a neighbor's waste steam unless delivery guarantees match prime utility contracts.

### 2. Bilateral Contract Fragility
If Factory A halts operations for maintenance, Factory B loses its thermal feed. Symbiosis networks require **buffer storage nodes** or tri-party risk insurance.

### 3. Regulatory Classification
Under prevailing environmental guidelines, one plant's high-purity calcium carbonate by-product is categorized as 'hazardous industrial waste', requiring costly transit manifests despite its suitability as an agricultural soil neutralizer.

True circularity in African industrial hubs requires redesigning regulatory liability and standardizing secondary supply agreements.`,
      coverImage: 'https://images.unsplash.com/photo-1508873696983-2df5293cb32b?auto=format&fit=crop&w=1200&q=80',
      readingTime: '4 min read',
      tags: ['Industrial Symbiosis', 'Policy', 'Economics', 'Field Notes'],
      publicationDate: 'September 14, 2026',
      featured: false,
      status: 'published',
      authorId: 'system_curator',
      authorEmail: 'iloritolulope02@gmail.com',
      createdAt: '2026-09-14T11:00:00.000Z',
      updatedAt: '2026-09-14T11:00:00.000Z',
    },
  ],
};

// Seed Firestore once if collection is empty
export async function seedInitialJournalContent(adminUid: string, adminEmail: string) {
  try {
    const videoSnap = await getDocs(query(collection(db, 'videos'), where('status', '==', 'published')));
    if (videoSnap.empty) {
      for (const item of INITIAL_JOURNAL_CONTENT.videos) {
        await setDoc(doc(db, 'videos', item.id), {
          ...item,
          authorId: adminUid,
          authorEmail: adminEmail,
        });
      }
    }

    const seriesSnap = await getDocs(query(collection(db, 'filmSeries'), where('status', '==', 'published')));
    if (seriesSnap.empty) {
      for (const item of INITIAL_JOURNAL_CONTENT.filmSeries) {
        await setDoc(doc(db, 'filmSeries', item.id), {
          ...item,
          authorId: adminUid,
          authorEmail: adminEmail,
        });
      }
    }

    const epSnap = await getDocs(query(collection(db, 'episodes'), where('status', '==', 'published')));
    if (epSnap.empty) {
      for (const item of INITIAL_JOURNAL_CONTENT.episodes) {
        await setDoc(doc(db, 'episodes', item.id), {
          ...item,
          authorId: adminUid,
          authorEmail: adminEmail,
        });
      }
    }

    const noteSnap = await getDocs(query(collection(db, 'fieldNotes'), where('status', '==', 'published')));
    if (noteSnap.empty) {
      for (const item of INITIAL_JOURNAL_CONTENT.fieldNotes) {
        await setDoc(doc(db, 'fieldNotes', item.id), {
          ...item,
          authorId: adminUid,
          authorEmail: adminEmail,
        });
      }
    }
  } catch (error) {
    // Non-fatal if rules or permissions prevent seeding
    console.warn('Seed operation completed or skipped:', error);
  }
}

// -------------------------------------------------------------
// PUBLIC QUERIES (Only Published Content)
// -------------------------------------------------------------

export async function getPublishedVideos(): Promise<VideoItem[]> {
  try {
    const q = query(
      collection(publicDb, 'videos'),
      where('status', '==', 'published')
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      return INITIAL_JOURNAL_CONTENT.videos;
    }
    const items = snap.docs.map((d) => d.data() as VideoItem);
    return items.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch (error) {
    console.warn('Falling back to local curated videos:', error);
    return INITIAL_JOURNAL_CONTENT.videos;
  }
}

export async function getPublishedFilmSeries(): Promise<FilmSeriesItem[]> {
  try {
    const q = query(
      collection(publicDb, 'filmSeries'),
      where('status', '==', 'published')
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      return INITIAL_JOURNAL_CONTENT.filmSeries;
    }
    const items = snap.docs.map((d) => d.data() as FilmSeriesItem);
    return items.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch (error) {
    console.warn('Falling back to local curated film series:', error);
    return INITIAL_JOURNAL_CONTENT.filmSeries;
  }
}

export async function getPublishedEpisodes(seriesId?: string): Promise<EpisodeItem[]> {
  try {
    let q = query(
      collection(publicDb, 'episodes'),
      where('status', '==', 'published')
    );
    if (seriesId) {
      q = query(
        collection(publicDb, 'episodes'),
        where('seriesId', '==', seriesId),
        where('status', '==', 'published')
      );
    }
    const snap = await getDocs(q);
    if (snap.empty) {
      return seriesId
        ? INITIAL_JOURNAL_CONTENT.episodes.filter((e) => e.seriesId === seriesId)
        : INITIAL_JOURNAL_CONTENT.episodes;
    }
    const items = snap.docs.map((d) => d.data() as EpisodeItem);
    return items.sort((a, b) => a.episodeNumber - b.episodeNumber);
  } catch (error) {
    console.warn('Falling back to local curated episodes:', error);
    return seriesId
      ? INITIAL_JOURNAL_CONTENT.episodes.filter((e) => e.seriesId === seriesId)
      : INITIAL_JOURNAL_CONTENT.episodes;
  }
}

export async function getPublishedFieldNotes(): Promise<FieldNoteItem[]> {
  try {
    const q = query(
      collection(publicDb, 'fieldNotes'),
      where('status', '==', 'published')
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      return INITIAL_JOURNAL_CONTENT.fieldNotes;
    }
    const items = snap.docs.map((d) => d.data() as FieldNoteItem);
    return items.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  } catch (error) {
    console.warn('Falling back to local curated field notes:', error);
    return INITIAL_JOURNAL_CONTENT.fieldNotes;
  }
}

// -------------------------------------------------------------
// SLUG LOOKUPS
// -------------------------------------------------------------

export async function getVideoBySlug(slug: string): Promise<VideoItem | undefined> {
  const all = await getPublishedVideos();
  return all.find((v) => v.slug === slug);
}

export async function getFilmSeriesBySlug(slug: string): Promise<FilmSeriesItem | undefined> {
  const all = await getPublishedFilmSeries();
  return all.find((s) => s.slug === slug);
}

export async function getEpisodeBySlugs(seriesSlug: string, episodeSlug: string): Promise<EpisodeItem | undefined> {
  const all = await getPublishedEpisodes();
  return all.find((e) => e.seriesSlug === seriesSlug && e.slug === episodeSlug);
}

export async function getFieldNoteBySlug(slug: string): Promise<FieldNoteItem | undefined> {
  const all = await getPublishedFieldNotes();
  return all.find((n) => n.slug === slug);
}

// -------------------------------------------------------------
// ADMIN OPERATIONS (Authorized only)
// -------------------------------------------------------------

export async function getAllAdminContent(): Promise<JournalContent[]> {
  try {
    const [vidSnap, seriesSnap, epSnap, noteSnap] = await Promise.all([
      getDocs(collection(db, 'videos')),
      getDocs(collection(db, 'filmSeries')),
      getDocs(collection(db, 'episodes')),
      getDocs(collection(db, 'fieldNotes')),
    ]);

    const videos = vidSnap.docs.map((d) => ({ ...d.data(), type: 'video' } as VideoItem));
    const series = seriesSnap.docs.map((d) => ({ ...d.data(), type: 'film_series' } as FilmSeriesItem));
    const episodes = epSnap.docs.map((d) => ({ ...d.data(), type: 'episode' } as EpisodeItem));
    const notes = noteSnap.docs.map((d) => ({ ...d.data(), type: 'field_note' } as FieldNoteItem));

    const combined: JournalContent[] = [...videos, ...series, ...episodes, ...notes];

    if (combined.length === 0) {
      // Return initial items so admin can inspect or save them to DB
      return [
        ...INITIAL_JOURNAL_CONTENT.videos,
        ...INITIAL_JOURNAL_CONTENT.filmSeries,
        ...INITIAL_JOURNAL_CONTENT.episodes,
        ...INITIAL_JOURNAL_CONTENT.fieldNotes,
      ];
    }

    return combined.sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'content_admin_collection');
  }
}

export async function createJournalItem(
  type: ContentType,
  item: Omit<JournalContent, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const id = `${type}-${Date.now()}`;
  const now = new Date().toISOString();
  const collectionName =
    type === 'video'
      ? 'videos'
      : type === 'film_series'
      ? 'filmSeries'
      : type === 'episode'
      ? 'episodes'
      : 'fieldNotes';

  const fullItem: JournalContent = {
    ...item,
    id,
    type,
    createdAt: now,
    updatedAt: now,
  } as JournalContent;

  try {
    await setDoc(doc(db, collectionName, id), fullItem);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${collectionName}/${id}`);
  }
}

export async function updateJournalItem(
  type: ContentType,
  id: string,
  updates: Partial<JournalContent>
): Promise<void> {
  const collectionName =
    type === 'video'
      ? 'videos'
      : type === 'film_series'
      ? 'filmSeries'
      : type === 'episode'
      ? 'episodes'
      : 'fieldNotes';

  const payload = {
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  try {
    await updateDoc(doc(db, collectionName, id), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${collectionName}/${id}`);
  }
}

export async function updateContentStatus(
  type: ContentType,
  id: string,
  newStatus: ContentStatus
): Promise<void> {
  await updateJournalItem(type, id, { status: newStatus });
}

export async function deleteJournalItem(type: ContentType, id: string): Promise<void> {
  const collectionName =
    type === 'video'
      ? 'videos'
      : type === 'film_series'
      ? 'filmSeries'
      : type === 'episode'
      ? 'episodes'
      : 'fieldNotes';

  try {
    await deleteDoc(doc(db, collectionName, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${collectionName}/${id}`);
  }
}
