/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from "./components/Header";
import { Cursor } from "./components/Cursor";
import { Hero } from "./components/Hero";
import { Diagnosis } from "./components/Diagnosis";
import { Strategy } from "./components/Strategy";
import { WhatWeProduce } from "./components/WhatWeProduce";
import { Benchmarks } from "./components/Benchmarks";
import { Rubrics } from "./components/Rubrics";
import { Expertise } from "./components/Expertise";
import { Pricing } from "./components/Pricing";
import { Process } from "./components/Process";
import { CTA } from "./components/CTA";

export default function App() {
  return (
    <div className="relative min-h-screen bg-brand-black text-brand-offwhite selection:bg-brand-gold selection:text-brand-black">
      {/* Interactive Custom Cursor dot and ring */}
      <Cursor />

      {/* Translucent dynamic sticky header */}
      <Header />

      {/* Main presentation canvas */}
      <main className="w-full relative">
        {/* Section 1: Hero Cover */}
        <Hero />

        {/* Section 2: Problem / Diagnosis of the market */}
        <Diagnosis />

        {/* Section 3: Position Strategy 90/10 Split */}
        <Strategy />

        {/* Section 4: Content Formats & Mockups */}
        <WhatWeProduce />

        {/* Section 5: Global SMM Standards Benchmarks */}
        <Benchmarks />

        {/* Section 6: Editorial Rubrics Matrix */}
        <Rubrics />

        {/* Section 7: Specialist Expertise & Toolbox */}
        <Expertise />

        {/* Section 8: Interactive Pricing Plans */}
        <Pricing />

        {/* Section 9: Smooth Sequential Timeline */}
        <Process />

        {/* Section 10: High-Impact Golden Final Call-to-Action */}
        <CTA />
      </main>
    </div>
  );
}

