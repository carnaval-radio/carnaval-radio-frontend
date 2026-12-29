import Hero from "@/components/Hero/Hero";
import Sponsors from "@/components/Sponsors/Sponsors";
import PostCard from "@/components/Post/PostCard";
import SocialWidget from "@/components/Socials/SocialWidget";
import LatestComments from "@/components/LatestComments";
import { fetchPosts } from "@/GlobalState/ApiCalls/fetchPosts";
import { fetchSocialPosts } from "@/GlobalState/ApiCalls/fetchSocials";
import { pageMetadata, SITE_TITLE, SITE_DESCRIPTION } from "@/helpers/seo";
import Link from "next/link";

export async function generateMetadata() {
  return pageMetadata(SITE_TITLE, SITE_DESCRIPTION, "/");
}

const page = async () => {
  const enableSocialPosts = process.env.ENABLE_SOCIAL_POSTS === "true";

  const posts = await fetchPosts();

  const socialPosts = enableSocialPosts ? await fetchSocialPosts() : [];

  return (
    <section className="flex-grow">
      <Hero />
      <Sponsors />
      {posts && <PostCard posts={posts.slice(0, 3)} widePosts={posts.slice(3, 4)} ultraWidePosts={posts.slice(4, 5)} />}
      <SocialWidget posts={socialPosts.slice(0, 3)} widePosts={socialPosts.slice(3, 4)} ultraWidePosts={socialPosts.slice(4, 5)} />
      <div className="px-4 py-4 sm:py-8 md:px-8">
        <LatestComments />
      </div>
      <div className={socialPosts.length <= 4 ? "min-[120rem]:hidden" : socialPosts.length <= 5 ? "min-[160rem]:hidden" : ""}>
        <SocialWidget posts={socialPosts.slice(3, 6)} widePosts={socialPosts.slice(6, 8)} ultraWidePosts={socialPosts.slice(8, 10)} wideHiddenCount={1} ultraWideHiddenCount={2} continuation />
      </div>
      <div className={posts.length <= 4 ? "min-[120rem]:hidden" : posts.length <= 5 ? "min-[160rem]:hidden" : ""}>
        {posts && <PostCard posts={posts.slice(3, 6)} widePosts={posts.slice(6, 8)} ultraWidePosts={posts.slice(8, 10)} wideHiddenCount={1} ultraWideHiddenCount={2} hideTitle={true} />}
      </div>

      {/* SEO Content Section */}
      <section className="bg-gray-50 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Carnaval Radio: 24/7 Vastelaovend muziek
          </h1>
          <div className="prose prose-lg max-w-none text-gray-700">
            <h3 className="text-xl font-semibold mb-2">Wat is Carnaval Radio?</h3>
            <p className="text-lg leading-relaxed mb-4">
              <strong>Carnaval Radio</strong> brengt sinds 2005 de Limburgse
              Vastelaovend bij je thuis. Het hele jaar door hoor je bij ons de
              beste Limburgse en Duitse carnavalsmuziek.
            </p>

            <p className="text-lg leading-relaxed mb-4">
              We willen de Vastelaovend levend houden in Brunssum, Parkstad en
              heel Limburg. Daarom draaien we 24/7 muziek, nemen we verzoekjes
              aan en streamen we gratis.
            </p>
            <h3 className="text-xl font-semibold mb-2">Hoe luister je naar Carnaval Radio?</h3>
            <p className="text-lg leading-relaxed mb-4">
              Je kunt gratis <Link href="/luisteren" className="underline">online luisteren</Link> via
              de speler op deze website. Carnaval Radio draait het hele jaar door,
              24 uur per dag. Wil je een nummer horen?{" "}
              <Link href="/verzoekjes" className="underline">Stuur een verzoekje via WhatsApp</Link>.
            </p>

            <p className="text-lg leading-relaxed mb-4">
              Tijdens de carnavalsperiode maken we live-uitzendingen vanuit
              meerdere cafés in Brunssum. Hoogtepunt is onze jaarlijkse
              feestavond, waar bekende Limburgse artiesten optreden, vaak zelfs
              de LVK-winnaar van dat jaar. Bekijk onze{" "}
              <Link href="/evenementen" className="underline">evenementen</Link> en{" "}
              <Link href="/live-uitzendingen" className="underline">live-uitzendingen</Link> voor
              meer informatie.
            </p>

            <p className="text-lg leading-relaxed mb-4">
              Carnaval Radio is er voor iedereen die de sfeer van de
              Vastelaovend alvast wil ervaren, thuis, onderweg of samen met
              vrienden. Luister en vier mee met wat ons in Parkstad en Limburg
              verbindt.
            </p>
          </div>
        </div>
      </section>
    </section>
  );
};

export default page;
