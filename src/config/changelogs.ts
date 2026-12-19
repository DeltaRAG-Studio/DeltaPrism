export interface ChangelogProduct {
  id: string
  name: string
  snapshot: string
  sourceUrl: string
  linkBase: string
  repositoryUrl: string
}

export const CHANGELOG_PRODUCTS = [
  {
    id: 'deltarag',
    name: 'DeltaRAG Studio',
    snapshot: 'snapshot.md',
    sourceUrl: 'https://raw.githubusercontent.com/Deltropy/DeltaRAG-Studio/main/CHANGELOG.md',
    linkBase: 'https://github.com/Deltropy/DeltaRAG-Studio/blob/main/',
    repositoryUrl: 'https://github.com/Deltropy/DeltaRAG-Studio/blob/main/CHANGELOG.md',
  },
  {
    id: 'deltaseed',
    name: 'DeltaSeed',
    snapshot: 'deltaseed.md',
    sourceUrl: 'https://raw.githubusercontent.com/Deltropy/DeltaSeed/main/CHANGELOG.md',
    linkBase: 'https://github.com/Deltropy/DeltaSeed/blob/main/',
    repositoryUrl: 'https://github.com/Deltropy/DeltaSeed/blob/main/CHANGELOG.md',
  },
  {
    id: 'deltaprism',
    name: 'DeltaPrism',
    snapshot: 'deltaprism.md',
    sourceUrl: 'https://raw.githubusercontent.com/Deltropy/DeltaPrism/main/CHANGELOG.md',
    linkBase: 'https://github.com/Deltropy/DeltaPrism/blob/main/',
    repositoryUrl: 'https://github.com/Deltropy/DeltaPrism/blob/main/CHANGELOG.md',
  },
] as const satisfies readonly ChangelogProduct[]
