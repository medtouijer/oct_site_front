import HeroSlider from "@/components/home/HeroSlider";
import ActualitesSection from "@/components/home/ActualitesSection";
import MissionSection from "@/components/home/MissionSection";
import ProduitsSection from "@/components/home/ProduitsSection";
import StatsSection from "@/components/home/StatsSection";
import ActivitesSection from "@/components/home/ActivitesSection";
import MediatequeSection from "@/components/home/MediatequeSection";
import client from "@/lib/apollo";
import { GET_HOME } from "@/lib/queries";

export const revalidate = 300; // revalidate every 5 min

async function getHomeData() {
  try {
    const { data } = await client.query({ query: GET_HOME });
    return data?.octHome;
  } catch {
    return null;
  }
}

export default async function HomePage() {
  const home = await getHomeData();

  return (
    <>
      <HeroSlider slides={home?.slider ?? []} />
      <ActualitesSection
        actualites={home?.actualites ?? []}
        appelsOffres={home?.appels_offres ?? []}
      />
      <MissionSection />
      <ProduitsSection produits={home?.produits ?? []} />
      <StatsSection stats={home?.stats ?? []} />
      <ActivitesSection activites={home?.activites ?? []} />
      <MediatequeSection medias={home?.medias ?? []} />
    </>
  );
}
