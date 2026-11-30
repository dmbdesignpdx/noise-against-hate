import type { Metadata } from "next";

import { About } from "@/components/about";
import { Callout } from "@/components/callout";
import { Schema } from "@/components/schema";
import { Search } from "@/components/search";
import { homeMetaData } from "@/content/meta";
import { homeSchema } from "@/content/structured";

export const metadata: Metadata = {
  description: homeMetaData.description,
};

export default function Home() {
  return (
    <>
      <Search />
      <About />
      <Callout />
      <Schema data={homeSchema} />
    </>
  );
}
