import { Suspense } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ContactPage } from "@/components/sections/ContactPage";
import {
  SERVICE_VALUES,
  type ServiceValue,
} from "@/lib/services";

type ContactSearchParams = {
  service?: string | string[];
  audience?: string | string[];
};

type ContactRouteProps = {
  searchParams: Promise<ContactSearchParams>;
};

function ContactPageFallback() {
  return (
    <section
      aria-label="Loading contact preferences"
      aria-busy="true"
      className="flex min-h-[60vh] items-center justify-center bg-[#121220] px-5 py-12 lg:bg-[#0D0D1B]"
    >
      <p className="font-body text-body-md text-neutral-70">
        Preparing your contact options...
      </p>
    </section>
  );
}

async function ContactRouteContent({
  searchParams,
}: ContactRouteProps) {
  const params = await searchParams;

  const serviceParam = Array.isArray(params.service)
    ? params.service[0]
    : params.service;

  const audienceParam = Array.isArray(params.audience)
    ? params.audience[0]
    : params.audience;

  const initialService = SERVICE_VALUES.includes(
    serviceParam as ServiceValue,
  )
    ? (serviceParam as ServiceValue)
    : "Web Development";

  const initialAudience =
    audienceParam === "B2C" ? "B2C" : "B2B";

  return (
    <ContactPage
      initialService={initialService}
      initialAudience={initialAudience}
    />
  );
}

export default function ContactRoute({
  searchParams,
}: ContactRouteProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <Header />

      <main id="main" className="flex-1">
        <Suspense fallback={<ContactPageFallback />}>
          <ContactRouteContent searchParams={searchParams} />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
