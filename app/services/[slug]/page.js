import { notFound } from "next/navigation";
import ServiceDetail from "./ServiceDetail";
import { serviceContent, serviceSlugs } from "./serviceContent";

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const svc = serviceContent[slug];
  if (!svc) return {};
  return {
    title: svc.metaTitle,
    description: svc.metaDescription,
    alternates: {
      canonical: svc.canonical,
    },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const svc = serviceContent[slug];
  if (!svc) notFound();
  return <ServiceDetail service={svc} />;
}
