import { gql } from "@apollo/client";

export const GET_HOME = gql`
  query GetHome {
    octHome {
      slider {
        id titre_fr titre_ar sous_titre_fr sous_titre_ar image lien ordre
      }
      actualites {
        id titre_fr titre_ar description_fr date_publication categorie image
      }
      appels_offres {
        id reference titre_fr titre_ar date_limite statut categorie
      }
      produits {
        id slug nom_fr nom_ar description_fr image ordre
      }
      activites {
        id slug titre_fr titre_ar description_fr image icone ordre
      }
      medias {
        id titre_fr titre_ar type url thumbnail ordre
      }
      stats {
        cle valeur
      }
    }
  }
`;

export const GET_ACTUALITES = gql`
  query GetActualites($limit: Int, $categorie: String) {
    octActualites(limit: $limit, categorie: $categorie) {
      id titre_fr titre_ar description_fr image date_publication categorie
    }
  }
`;

export const GET_ACTUALITE = gql`
  query GetActualite($id: ID!) {
    octActualite(id: $id) {
      id titre_fr titre_ar titre_en
      description_fr description_ar
      contenu_fr contenu_ar
      image date_publication categorie
    }
  }
`;

export const GET_APPELS_OFFRES = gql`
  query GetAppelsOffres($statut: String) {
    octAppelsOffres(statut: $statut) {
      id reference titre_fr titre_ar date_publication date_limite statut categorie
    }
  }
`;

export const GET_PRODUITS = gql`
  query GetProduits {
    octProduits {
      id slug nom_fr nom_ar description_fr image ordre
    }
  }
`;

export const GET_PRODUIT = gql`
  query GetProduit($slug: String!) {
    octProduit(slug: $slug) {
      id slug nom_fr nom_ar nom_en
      description_fr description_ar description_en
      contenu_fr contenu_ar image
    }
  }
`;

export const GET_ACTIVITES = gql`
  query GetActivites {
    octActivites {
      id slug titre_fr titre_ar description_fr image icone ordre
    }
  }
`;

export const GET_PAGE = gql`
  query GetPage($slug: String!) {
    octPage(slug: $slug) {
      id slug titre_fr titre_ar titre_en
      contenu_fr contenu_ar contenu_en
      image meta_description
    }
  }
`;

export const GET_MEDIAS = gql`
  query GetMedias($limit: Int) {
    octMedias(limit: $limit) {
      id titre_fr titre_ar type url thumbnail ordre
    }
  }
`;

export const SUBSCRIBE_NEWSLETTER = gql`
  mutation Subscribe($email: String!) {
    octSubscribeNewsletter(email: $email) {
      success message
    }
  }
`;
