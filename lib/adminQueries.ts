import { gql } from "@apollo/client"

// ── Actualités ──────────────────────────────────────────────

export const ADMIN_GET_ACTUALITES = gql`
  query AdminGetActualites {
    octActualitesAdmin(limit: 100) {
      id
      titre_fr
      categorie
      date_publication
      publie
    }
  }
`

export const ADMIN_GET_ACTUALITE = gql`
  query AdminGetActualite($id: ID!) {
    octActualiteAdmin(id: $id) {
      id
      titre_fr
      titre_ar
      description_fr
      description_ar
      contenu_fr
      contenu_ar
      image
      categorie
      date_publication
      publie
    }
  }
`

export const CREATE_ACTUALITE = gql`
  mutation CreateActualite($input: CreateActualiteInput!) {
    createOctActualite(input: $input) {
      id
      titre_fr
    }
  }
`

export const UPDATE_ACTUALITE = gql`
  mutation UpdateActualite($id: ID!, $input: UpdateActualiteInput!) {
    updateOctActualite(id: $id, input: $input) {
      id
      titre_fr
    }
  }
`

export const DELETE_ACTUALITE = gql`
  mutation DeleteActualite($id: ID!) {
    deleteOctActualite(id: $id)
  }
`

// ── Appels d'offres ─────────────────────────────────────────

export const ADMIN_GET_APPELS = gql`
  query AdminGetAppels {
    octAppelsOffresAdmin(limit: 100) {
      id
      reference
      titre_fr
      statut
      date_publication
      date_limite
    }
  }
`

export const ADMIN_GET_APPEL = gql`
  query AdminGetAppel($id: ID!) {
    octAppelOffreAdmin(id: $id) {
      id
      reference
      titre_fr
      titre_ar
      description_fr
      description_ar
      categorie
      date_publication
      date_limite
      statut
      fichier
    }
  }
`

export const CREATE_APPEL = gql`
  mutation CreateAppel($input: CreateAppelOffreInput!) {
    createOctAppelOffre(input: $input) {
      id
      titre_fr
    }
  }
`

export const UPDATE_APPEL = gql`
  mutation UpdateAppel($id: ID!, $input: UpdateAppelOffreInput!) {
    updateOctAppelOffre(id: $id, input: $input) {
      id
      titre_fr
    }
  }
`

export const DELETE_APPEL = gql`
  mutation DeleteAppel($id: ID!) {
    deleteOctAppelOffre(id: $id)
  }
`

// ── Pages ────────────────────────────────────────────────────

export const ADMIN_GET_PAGES = gql`
  query AdminGetPages {
    octPagesAdmin {
      id
      slug
      titre_fr
      ordre
      actif
    }
  }
`

export const ADMIN_GET_PAGE = gql`
  query AdminGetPage($id: ID!) {
    octPageAdmin(id: $id) {
      id
      slug
      titre_fr
      titre_ar
      contenu_fr
      contenu_ar
      image
      meta_description
      ordre
      actif
    }
  }
`

export const CREATE_PAGE = gql`
  mutation CreatePage($input: CreatePageInput!) {
    createOctPage(input: $input) {
      id
      slug
    }
  }
`

export const UPDATE_PAGE = gql`
  mutation UpdatePage($id: ID!, $input: UpdatePageInput!) {
    updateOctPage(id: $id, input: $input) {
      id
      slug
    }
  }
`

export const DELETE_PAGE = gql`
  mutation DeletePage($id: ID!) {
    deleteOctPage(id: $id)
  }
`
