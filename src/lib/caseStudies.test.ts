import { describe, expect, it } from "vitest";
import { CASE_STUDIES, getCaseStudy, LATEST_PROJECT_SLUGS, PROJECT_CATEGORY_SLUGS } from "@/content/caseStudies";
import { inferClientType, inferRegion } from "./projectFilters";

describe("confirmed project scope", () => {
  it("maps project categories to explicit existing slugs", () => {
    expect(PROJECT_CATEGORY_SLUGS["Network Troubleshooting"]).toEqual(["platinum-life-network-infrastructure-support", "specialised-data-cabling", "tiger-brands-fourways-cctv-support"]);
    expect(PROJECT_CATEGORY_SLUGS["Projector & AV Installation"]).toEqual(["tiger-brands-boardroom-technology", "projector-installations", "smart-boards-in-classrooms"]);
    expect(PROJECT_CATEGORY_SLUGS["Specialised Data Cabling"]).toContain("sun-international-head-office");
    Object.values(PROJECT_CATEGORY_SLUGS).flat().forEach(slug => expect(getCaseStudy(slug)).toBeDefined());
    expect(getCaseStudy("inco-creative-storage")?.gallery?.map(g => g.src.split("/").pop())).toEqual([expect.stringMatching(/\.webp$|\.jpg$|\.png$/), "inco-creative-harbour-cctv.webp"]);
  });

  it("adds the November batch before Eve with all 27 bundled photos in their specified entries", () => {
    expect(CASE_STUDIES.slice(-15, -7).map(s => s.slug)).toEqual(["smart-boards-in-classrooms", "school-network-upgrade-and-training", "pretoria-field-skills-development", "creative-display-and-workstation-supply", "edenvale-microsoft-365-data-restoration", "famous-brands-johannesburg-field-support", "frederic-place-donated-website", "always-on-it-helion-field-support"]);
    const used = CASE_STUDIES.flatMap(s => [s.hero, ...(s.gallery ?? []).map(g => g.src)]).filter(u => u.startsWith("/project-photos/"));
    expect(new Set(used).size).toBe(45);
    expect(used.length).toBe(45);
    expect(PROJECT_CATEGORY_SLUGS["Website Services"]).toEqual(["frederic-place-donated-website"]);
    expect(PROJECT_CATEGORY_SLUGS["Projector & AV Installation"]).toContain("smart-boards-in-classrooms");
    expect(PROJECT_CATEGORY_SLUGS["Specialised Data Cabling"]).toContain("school-network-upgrade-and-training");
    expect(getCaseStudy("specialised-data-cabling")?.gallery).toHaveLength(7);
    expect(CASE_STUDIES[CASE_STUDIES.length - 5]?.slug).toBe("tiger-brands-fourways-cctv-support");
    expect(CASE_STUDIES[CASE_STUDIES.length - 6]?.slug).toBe("rural-wireless-connectivity");
    expect(CASE_STUDIES[CASE_STUDIES.length - 7]?.slug).toBe("insurance-network-infrastructure");
    expect(PROJECT_CATEGORY_SLUGS["Specialised Data Cabling"]).toContain("insurance-network-infrastructure");
    expect(getCaseStudy("projector-installations")?.gallery?.[0]?.caption).toBe("InFocus projector installed by Siyakha");
  });

  it("puts Sun first, the laptop showcase immediately before Eve last, preserving every other study's relative order", () => {
    expect(CASE_STUDIES[0]?.slug).toBe("sun-international-head-office");
    expect(CASE_STUDIES[CASE_STUDIES.length - 1]?.slug).toBe("eve-on-board-guest-wifi-website-voip");
    expect(CASE_STUDIES[CASE_STUDIES.length - 16]?.slug).toBe("projector-installations");
    expect(CASE_STUDIES[CASE_STUDIES.length - 17]?.slug).toBe("specialised-data-cabling");
    expect(CASE_STUDIES[CASE_STUDIES.length - 18]?.slug).toBe("refurbished-laptop-sales");
    expect(CASE_STUDIES.slice(1, -18).map(study => study.slug)).toEqual([
      "platinum-life-network-infrastructure-support",
      "taxi-fleet-advertising-wifi",
      "short-stay-guest-wifi",
      "municipal-cbd-calltech-microsoft-365",
      "tcts-autobody-randburg",
      "afro-muse-hair-and-beauty",
      "angolan-mining-business-forum",
      "impala-platinum-laptop-rollout",
      "campuskey-port-elizabeth",
      "sapath-network-infrastructure",
      "catch-22-connectivity",
      "nomination-italy-waterfront",
      "st-josephs-marist-cape-town",
      "tiger-brands-boardroom-technology",
      "capital-air-randburg",
      "kwamashu-training-facility",
      "johannesburg-school-computer-lab",
      "northern-johannesburg-restaurant-av-wifi",
      "exmile-student-accommodation",
      "franchise-firewall-wifi-rollout",
      "inco-creative-storage",
      "marist-brothers-linmeyer",
    ]);
  });
  it("limits the laptop showcase to offered refurbished sales and exact example photos without inferred commercial or device claims", () => {
    const slug = "refurbished-laptop-sales";
    const study = getCaseStudy(slug);
    expect(CASE_STUDIES.filter(item => item.slug === slug)).toHaveLength(1);
    expect(study?.client).toBe("Refurbished laptop sales");
    expect(study?.industry).toBe("Commercial & Corporate Offices");
    expect(study?.services).toEqual(["Refurbished laptop sales"]);
    expect(study?.factual?.scope).toEqual(study?.services);
    expect(study?.location).toBe("");
    expect(study?.year).toBeUndefined();
    expect(study?.status).toBeUndefined();
    expect(study?.equipment).toBeUndefined();
    expect(study?.quote).toBeUndefined();
    expect(study?.clientIdentity).toBeUndefined();
    expect(study?.factual?.scopeMetric).toBeUndefined();
    expect(study?.results).toEqual([]);
    expect(study?.process).toEqual([]);
    expect(JSON.stringify(study)).not.toMatch(/warranty|in stock|grade|order now|\b(?:HP|Dell|Lenovo|RAM|SSD|Intel|AMD)\b|R\s*\d/i);
    expect(LATEST_PROJECT_SLUGS).not.toContain(slug);
    expect(study?.hero).toMatch(/\/refurbished-laptop-keyboard-view\.webp$/);
    expect(study?.heroPhoto).toMatchObject({ width: 1080, height: 1440, portrait: true });
    expect(study?.gallery).toHaveLength(1);
    expect(study?.gallery?.[0]).toMatchObject({ src: expect.stringMatching(/\/refurbished-laptop-convertible-view\.webp$/), width: 1080, height: 1440, enhanced: true });
  });
  it("limits Platinum Life to one support request with contextual rack/cabling photos and no inferred delivery claims", () => {
    const slug = "platinum-life-network-infrastructure-support";
    const study = getCaseStudy(slug);
    expect(CASE_STUDIES.filter(item => item.slug === slug)).toHaveLength(1);
    expect(study?.client).toBe("Platinum Life");
    expect(study?.industry).toBe("Commercial & Corporate Offices");
    expect(study?.services).toEqual(["Network infrastructure support", "Existing network cabinet and cabling"]);
    expect(study?.factual?.scope).toEqual(study?.services);
    expect(study?.location).toBe("");
    expect(study?.year).toBeUndefined();
    expect(study?.status).toBeUndefined();
    expect(study?.equipment).toBeUndefined();
    expect(study?.quote).toBeUndefined();
    expect(study?.clientIdentity).toBeUndefined();
    expect(study?.factual?.scopeMetric).toBeUndefined();
    expect(study?.results).toEqual([]);
    expect(study?.process).toEqual([]);
    expect(JSON.stringify(study)).not.toMatch(/completed|resolved|installed|retainer|ongoing|commissioned|Platinum (?:Tote|Mining)/i);
    expect(LATEST_PROJECT_SLUGS).not.toContain(slug);
    expect(study?.hero).toMatch(/\/platinum-life-network-rack-privacy\.webp$/);
    expect(study?.heroPhoto).toMatchObject({ width: 1080, height: 1440, portrait: true });
    expect(study?.gallery).toHaveLength(1);
    expect(study?.gallery?.[0]).toMatchObject({ src: expect.stringMatching(/\/platinum-life-rack-cabling-privacy\.webp$/), width: 810, height: 1440, enhanced: true });
  });
  it("keeps Eve on Board a single past project with no ongoing support or inferred equipment/date/location", () => {
    const slug = "eve-on-board-guest-wifi-website-voip";
    const study = getCaseStudy(slug);
    expect(CASE_STUDIES.filter(item => item.slug === slug)).toHaveLength(1);
    expect(study?.client).toBe("Eve on Board");
    expect(study?.summary).toContain("This is a past project; Siyakha no longer provides support for it.");
    expect(study?.factual?.overview).toBe(study?.summary?.replace("services. This is", "services. Siyakha prepared failover Wi-Fi equipment for the sites. This is"));
    expect(study?.services).toEqual(["Guest Wi-Fi", "Website support", "VoIP and telephony services"]);
    expect(study?.factual?.scope).toEqual(study?.services);
    expect(study?.location).toBe("");
    expect(study?.year).toBeUndefined();
    expect(study?.equipment).toBeUndefined();
    expect(study?.quote).toBeUndefined();
    expect(study?.clientIdentity).toBeUndefined();
    expect(study?.factual?.scopeMetric).toBeUndefined();
    expect(study?.results).toEqual([]);
    expect(LATEST_PROJECT_SLUGS).not.toContain(slug);
  });
  it("uses the exact Eve historical screenshot uncropped and one color equipment image", () => {
    const study = getCaseStudy("eve-on-board-guest-wifi-website-voip");
    expect(study?.hero).toMatch(/\/eve-on-board-historical-website\.webp$/);
    expect(study?.heroPhoto).toMatchObject({ width: 666, height: 1440, portrait: true, preserveFullScene: true });
    expect(study?.gallery).toHaveLength(2);
    expect(study?.gallery?.[0]).toMatchObject({ src: expect.stringMatching(/\/eve-on-board-network-equipment\.webp$/), width: 1440, height: 810, enhanced: true });
  });
  it("adds one Tiger Brands Fourways CCTV support request with only confirmed troubleshooting wording and two privacy-edited photos", () => {
    const slug = "tiger-brands-fourways-cctv-support";
    const study = getCaseStudy(slug);
    expect(CASE_STUDIES.filter(item => item.slug === slug)).toHaveLength(1);
    expect(study?.client).toBe("Tiger Brands");
    expect(study?.title).toBe("Tiger Brands Fourways: CCTV Troubleshooting & Recovery");
    expect(study?.industry).toBe("Commercial & Corporate Offices");
    expect(study?.location).toBe("Fourways, Johannesburg");
    expect(study?.summary).toBe("Siyakha provided on-site support at a Tiger Brands site in Fourways, troubleshooting CCTV channels that had lost video and working to restore visibility. We assist stores and franchise teams with diagnosing CCTV faults and getting their systems working again.");
    expect(study?.factual?.overview).toBe(study?.summary);
    expect(study?.factual?.scopeLabel).toBe("Support request");
    expect(study?.factual?.scope).toEqual(["On-site CCTV troubleshooting", "CCTV channels that had lost video", "Diagnostic support for stores and franchise teams"]);
    expect(study?.year).toBeUndefined();
    expect(study?.status).toBeUndefined();
    expect(study?.equipment).toBeUndefined();
    expect(study?.quote).toBeUndefined();
    expect(study?.clientIdentity).toBeUndefined();
    expect(study?.factual?.scopeMetric).toBeUndefined();
    expect(study?.results).toEqual([]);
    expect(study?.process).toEqual([]);
    expect(LATEST_PROJECT_SLUGS).not.toContain(slug);
    expect(PROJECT_CATEGORY_SLUGS["Network Troubleshooting"]).toContain(slug);
    expect(PROJECT_CATEGORY_SLUGS["Specialised Data Cabling"]).not.toContain(slug);
    expect(PROJECT_CATEGORY_SLUGS["Projector & AV Installation"]).not.toContain(slug);
    expect(study?.hero).toMatch(/\/tiger-fourways-cctv-view-privacy\.webp$/);
    expect(study?.heroPhoto).toMatchObject({ width: 1280, height: 720 });
    expect(study?.heroPhoto?.portrait).toBe(false);
    expect(study?.heroPhoto?.preserveFullScene).toBeUndefined();
    expect(study?.heroPhoto?.caption).toBe("CCTV monitoring equipment during troubleshooting. Camera views obscured for privacy.");
    expect(study?.heroPhoto?.alt).toContain("obscured for privacy");
    expect(study?.gallery).toHaveLength(1);
    expect(study?.gallery?.[0]).toMatchObject({ src: "/project-photos/tiger-fourways-cctv-no-video.webp", caption: "Technician investigating missing camera feeds. Site details obscured for privacy.", width: 839, height: 1050, enhanced: true });
    expect(study?.infoPanels?.[0]?.link).toEqual({ to: "/case-studies/tiger-brands-boardroom-technology", label: "See the boardroom AV case study" });
    expect(JSON.stringify(study)).not.toMatch(/SLA|uptime|retainer|ongoing service|commissioned|handover|before|after|completed|fully restored|\d+ (?:cameras|channels)/i);
    expect(getCaseStudy("tiger-brands-boardroom-technology")?.title).toBe("Tiger Brands: Smart Board, TV & Paradox Installation");
  });
  it("adds one anonymous 20-taxi rollout with only confirmed scope and the two exact supplied photos", () => {
    const study = getCaseStudy("taxi-fleet-advertising-wifi");
    expect(CASE_STUDIES.filter(item => item.slug === "taxi-fleet-advertising-wifi")).toHaveLength(1);
    expect(study?.client).toBe("Taxi fleet rollout");
    expect(study?.industry).toBe("Transport & Fleet");
    expect(study?.location).toBe("");
    expect(study?.year).toBeUndefined();
    expect(study?.factual?.scopeMetric).toEqual({ value: 20, label: "Taxis" });
    expect(study?.services).toEqual(["Smart TV installation in taxis", "Onboard advert playback", "Passenger Wi-Fi"]);
    expect(study?.factual?.scope).toEqual(study?.services);
    expect(study?.equipment).toBeUndefined();
    expect(study?.clientIdentity).toBeUndefined();
    expect(study?.quote).toBeUndefined();
    expect(study?.results).toEqual([]);
    expect(study?.hero).toMatch(/\/taxi-fleet-advertising-display\.webp$/);
    expect(study?.heroPhoto).toMatchObject({ width: 864, height: 1536, portrait: true });
    expect(study?.gallery).toHaveLength(1);
    expect(study?.gallery?.[0]).toMatchObject({ src: expect.stringMatching(/\/taxi-fleet-screen-mount\.webp$/), width: 864, height: 1536 });
    expect(LATEST_PROJECT_SLUGS).not.toContain("taxi-fleet-advertising-wifi");
  });
  it("adds one short-stay solution showcase with only the offered services and no property or contract claims", () => {
    const study = getCaseStudy("short-stay-guest-wifi");
    expect(CASE_STUDIES.filter(item => item.slug === "short-stay-guest-wifi")).toHaveLength(1);
    expect(study?.client).toBe("Short-stay accommodation");
    expect(study?.industry).toBe("Hospitality");
    expect(study?.location).toBe("");
    expect(inferRegion(study?.location ?? "")).toBe("");
    expect(study?.services).toEqual(["Guest Wi-Fi setup", "Guest access and coverage planning", "Smart TV connectivity"]);
    expect(study?.factual?.scope).toEqual(study?.services);
    expect(study?.year).toBeUndefined();
    expect(study?.equipment).toBeUndefined();
    expect(study?.quote).toBeUndefined();
    expect(study?.clientIdentity).toBeUndefined();
    expect(study?.factual?.scopeMetric).toBeUndefined();
    expect(study?.results).toEqual([]);
    expect(study?.process).toEqual([]);
    expect(LATEST_PROJECT_SLUGS).not.toContain("short-stay-guest-wifi");
  });
  it("uses only the supplied short-stay cover and three example photos in order", () => {
    const study = getCaseStudy("short-stay-guest-wifi");
    expect(study?.hero).toMatch(/\/short-stay-guest-wifi-lounge\.webp$/);
    expect(study?.heroPhoto).toMatchObject({ width: 1080, height: 1440, portrait: true });
    expect(study?.gallery).toHaveLength(3);
    expect(study?.gallery?.[0]).toMatchObject({ src: expect.stringMatching(/\/short-stay-guest-wifi-tv-privacy\.webp$/), width: 1080, height: 1440, enhanced: true });
    expect(study?.gallery?.[1]).toMatchObject({ src: expect.stringMatching(/\/short-stay-guest-wifi-living-area\.webp$/), width: 1440, height: 1080, enhanced: true });
    expect(study?.gallery?.[2]).toMatchObject({ src: "/project-photos/short-stay-guest-router-kit.webp", width: 330, height: 206 });
  });
  it("adds one municipal contractor support entry without replacing curated homepage projects", () => {
    const slug = "municipal-cbd-calltech-microsoft-365";
    expect(CASE_STUDIES.filter(study => study.slug === slug)).toHaveLength(1);
    expect(getCaseStudy(slug)?.client).toBe("Municipal CBD · CallTech");
    expect(LATEST_PROJECT_SLUGS).not.toContain(slug);
  });
  it("keeps municipal support in Government with its unknown region unassigned", () => {
    const study = getCaseStudy("municipal-cbd-calltech-microsoft-365");
    expect(study).toBeDefined();
    expect(study?.location).toBe("");
    expect(inferClientType(study?.industry ?? "")).toBe("Government");
    expect(inferRegion(study?.location ?? "")).toBe("");
  });
  it("limits municipal services to migration assistance and one month of user/file support", () => {
    const study = getCaseStudy("municipal-cbd-calltech-microsoft-365");
    expect(study?.services).toEqual(["Microsoft 365 migration support", "Multiple-user assistance", "One month of post-migration support", "File and document access/use checks"]);
    expect(study?.factual?.scope).toEqual(study?.services);
    expect(study?.factual?.scopeMetric).toBeUndefined();
    expect(study?.year).toBeUndefined();
    expect(study?.process).toEqual([]);
    expect(study?.results).toEqual([]);
    expect(study?.quote).toBeUndefined();
    expect(study?.equipment).toBeUndefined();
    expect(study?.clientIdentity).toBeUndefined();
  });
  it("keeps the municipal project photo-free until photography is supplied", () => {
    const study = getCaseStudy("municipal-cbd-calltech-microsoft-365");
    expect(study?.typeCover).toBeDefined();
    expect(study?.hero).toBe("");
    expect(study?.heroPhoto).toBeUndefined();
    expect(study?.gallery).toBeUndefined();
    expect(study?.sequence).toBeUndefined();
    expect(study?.beforeAfter).toBeUndefined();
  });
  it("keeps the existing retail entry as partner support without invented outcomes or dates", () => {
    const study = getCaseStudy("franchise-firewall-wifi-rollout");
    expect(CASE_STUDIES.filter(s => s.slug === "franchise-firewall-wifi-rollout")).toHaveLength(1);
    expect(study?.client).toBe("eXmile Technologies");
    expect(study?.factual?.scope).toEqual(["National multi-site field support", "Firewall installations", "Maintenance and new connectivity installs", "In-Store IT Support", "Guest Wi-Fi Solutions", "Desktop & Printer Support", "Network Rebuilds", "Comms-Cabinet Re-Cabling", "Store Signage Support", "CCTV Installation Support"]);
    expect(study?.services).toEqual(study?.factual?.scope);
    expect(study?.summary).toContain("national multi-site field support");
    expect(study?.factual?.overview).toContain("eXmile Technologies");
    expect(study?.year).toBeUndefined();
    expect(study?.location).toBe("South Africa");
    expect(study?.process).toEqual([]);
    expect(study?.results).toEqual([]);
    expect(study?.quote).toBeUndefined();
    expect(study?.clientIdentity).toBeUndefined();
    expect(study?.equipment).toBeUndefined();
    expect(study?.factual?.scopeMetric).toBeUndefined();
    expect(study?.hero).toMatch(/\/retail-partner-project-context\.webp$/);
    expect(study?.heroPhoto?.preserveFullScene).toBe(true);
    expect(study?.gallery?.[0]?.src).toBe(study?.hero);
  });
  it("limits TCTS to the confirmed expanded scope without invented product specifications or results", () => {
    const study = getCaseStudy("tcts-autobody-randburg");
    expect(study?.services).toEqual(["VoIP & telephony", "Website", "Printing support", "Wi-Fi", "CCTV installation", "Microsoft packages", "Server cabinet maintenance", "Support console to manage them", "Google review strategy"]);
    expect(study?.factual?.scope).toEqual(study?.services);
    expect(study?.hero).toMatch(/\/tcts-autobody-premises\.webp$/);
    expect(study?.heroPhoto?.caption).toBe("TCTS Autobody premises · identifying details obscured for privacy");
    expect(study?.location).toBe("Randburg");
    expect(study?.year).toBeUndefined();
    expect(study?.equipment).toBeUndefined();
    expect(study?.results).toEqual([]);
    expect(JSON.stringify(study)).not.toMatch(/365|Office|Azure|repair work|building work|completed|guaranteed|five.star|review gains/i);
    expect(CASE_STUDIES.filter(s => s.slug === "tcts-autobody-randburg")).toHaveLength(1);
  });
  it("keeps the confirmed Google review strategy scoped to TCTS rather than other clients", () => {
    expect(getCaseStudy("tcts-autobody-randburg")?.services).toContain("Google review strategy");
    for (const study of CASE_STUDIES.filter(s => s.slug !== "tcts-autobody-randburg")) {
      expect(study.services).not.toContain("Google review strategy");
    }
  });
  it("keeps Afro Muse explicitly in progress with only seven authorized scope items and the supplied contextual photograph", () => {
    const study = getCaseStudy("afro-muse-hair-and-beauty");
    expect(study?.status).toBe("Project in progress");
    expect(study?.services).toEqual(["Guest Wi-Fi", "CCTV", "Website and custom booking system", "Switches", "NVRs", "Commercial display", "Fibre management"]);
    expect(study?.factual?.scope).toEqual(study?.services);
    expect(study?.industry).toBe("Beauty & Wellness");
    expect(study?.location).toBe("");
    expect(study?.year).toBeUndefined();
    expect(study?.hero).toMatch(/\/afro-muse-interior-refined\.webp$/);
    expect(study?.typeCover).toBeUndefined();
    expect(study?.heroPhoto?.preserveFullScene).toBe(true);
    expect(study?.results).toEqual([]);
    expect(JSON.stringify(study)).not.toMatch(/completed|deployed|operational|launched|live booking/i);
    expect(CASE_STUDIES.filter(s => s.slug === "afro-muse-hair-and-beauty")).toHaveLength(1);
  });
  it("limits the forum to formulation without implying a deployed platform, venue or event delivery services", () => {
    const study = getCaseStudy("angolan-mining-business-forum");
    expect(study?.location).toBe("");
    expect(study?.industry).toBe("Events & Conferences");
    expect(study?.services).toEqual(["Digital systems formulation", "Event-management software tools"]);
    expect(study?.factual?.scope).toEqual(study?.services);
    expect(study?.year).toBeUndefined();
    expect(study?.quote).toBeUndefined();
    expect(study?.equipment).toBeUndefined();
    expect(study?.factual?.scopeMetric).toBeUndefined();
    expect(study?.results).toEqual([]);
    expect(study?.process).toEqual([]);
    expect(JSON.stringify(study)).not.toMatch(/launched|deployed|ticketing|payment|dashboard|registration|QR|CRM|staging|screenshots|South Africa/i);
    expect(CASE_STUDIES.filter((s) => s.slug === "angolan-mining-business-forum")).toHaveLength(1);
  });
  it("records Impala's wider rollout scale without claiming Siyakha completed or allocated every machine", () => {
    const study = getCaseStudy("impala-platinum-laptop-rollout");
    expect(study?.factual?.scopeMetric).toEqual({ value: "1,000+", label: "Machines in the wider rollout project" });
    expect(study?.services).toEqual(["On-site rollout resources", "Laptop allocation assistance"]);
    expect(study?.factual?.scope).toEqual(study?.services);
    expect(study?.location).toBe("North West, South Africa");
    expect(study?.industry).toBe("Mining");
    expect(study?.year).toBeUndefined();
    expect(study?.equipment).toBeUndefined();
    expect(study?.gallery).toHaveLength(1);
    expect(study?.gallery?.[0]?.src).toMatch(/\/impala-mine-team\.webp$/);
    expect(study?.gallery?.[0]?.caption).toContain("field team on the mine");
    expect(study?.hero).toMatch(/\/impala-rollout-privacy\.webp$/);
    expect(study?.typeCover).toBeUndefined();
    expect(study?.results).toEqual([]);
    expect(JSON.stringify(study)).not.toMatch(/completed|configuration|imaging|enrollment|testing|setup|allocated all/i);
    expect(CASE_STUDIES.filter((s) => s.slug === "impala-platinum-laptop-rollout")).toHaveLength(1);
  });

  it("records Sun International's updated 1,000+ data points as scope without the superseded count", () => {
    const study = getCaseStudy("sun-international-head-office");
    expect(study?.factual?.scopeMetric).toEqual({ value: "1,000+", label: "Data points across five floors" });
    expect(study?.factual?.scope).toContain("1,000+ data points");
    expect(study?.summary).toContain("1,000+ data points");
    expect(study?.factual?.overview).toContain("1,000+ data points");
    expect(JSON.stringify(study)).not.toContain("980");
    expect(study?.results).toEqual([]);
  });

  it("records the confirmed 50 Wi-Fi access points in Sun International's summary, overview and scope", () => {
    const study = getCaseStudy("sun-international-head-office");
    expect(study?.summary).toContain("50 Wi-Fi access points");
    expect(study?.factual?.overview).toContain("50 Wi-Fi access points");
    expect(study?.factual?.scope).toContain("50 Wi-Fi access points");
  });

  it("records completed data point repositioning and installation across five floors", () => {
    const study = getCaseStudy("sun-international-head-office");
    expect(study?.summary).toContain("completed data point repositioning and installation across five floors");
    expect(study?.factual?.overview).toContain("completed data point repositioning and installation across five floors");
    expect(study?.factual?.scope).toContain("Data point repositioning and installation across five floors");
  });

  it("preserves one Sun International entry, its exterior photo and taxonomy without additional disclosures", () => {
    const study = getCaseStudy("sun-international-head-office");
    expect(CASE_STUDIES.filter(s => s.slug === "sun-international-head-office")).toHaveLength(1);
    expect(study?.client).toBe("Sun International Head Office");
    expect(study?.industry).toBe("Commercial & Corporate Offices");
    expect(study?.location).toBe("");
    expect(study?.hero).toMatch(/\/sun-international-head-office\.jpg$/);
    expect(study?.gallery).toHaveLength(8);
    expect(study?.sequence).toBeUndefined();
    expect(study?.beforeAfter).toBeUndefined();
    expect(study?.quote).toBeUndefined();
    expect(study?.equipment).toBeUndefined();
    expect(study?.factual?.scope).toEqual(expect.arrayContaining(["Building-wide network cabling", "Rerouting of all cabling", "CCTV points", "Screens", "Boardrooms"]));
    expect(study?.services).toEqual(["Network Cabling", "Cable Rerouting", "CCTV Points", "Data Points", "Screens", "Boardrooms", "Wi-Fi Access Points"]);
  });

  it("leaves Sun International's unknown project date unset", () => {
    expect(getCaseStudy("sun-international-head-office")?.year).toBeUndefined();
  });

  it("keeps the six Sun photographs in order and appends only the two authorized additions", () => {
    const study = getCaseStudy("sun-international-head-office");
    const names = ["network-rack", "ceiling-access-point", "glass-facade", "lounge", "reception-sign", "lift-lobby", "night-exterior", "wall-data-points"];
    expect(study?.gallery).toHaveLength(names.length);
    for (const [index, name] of names.entries()) {
      expect(study?.gallery?.[index]?.src).toMatch(new RegExp(`^/__l5e/assets-v1/[^/]+/sun-international-${name}\\.webp$`));
      expect(study?.gallery?.[index]).toMatchObject({ width: 1080, height: 1440, enhanced: true });
    }
  });

  it("records St Joseph's confirmed location and scope without installation specifications", () => {
    const study = getCaseStudy("st-josephs-marist-cape-town");
    expect(study?.location).toBe("Cape Town");
    expect(study?.services).toEqual(["CCTV rollout", "Fibre integration", "Turnkey delivery"]);
    expect(study?.factual?.scope).toEqual(study?.services);
    expect(study?.year).toBeUndefined();
    expect(study?.equipment).toBeUndefined();
    expect(study?.factual?.scopeMetric).toBeUndefined();
    expect(study?.quote).toBeUndefined();
    expect(study?.results).toEqual([]);
  });

  it("keeps St Joseph's public imagery limited to the actual outdoor photo, without diagrams or maps", () => {
    const study = getCaseStudy("st-josephs-marist-cape-town");
    expect(study?.hero).toMatch(/\/st-joseph-outdoor-installation\.webp$/);
    expect(study?.gallery).toBeUndefined();
    expect(study?.sequence).toBeUndefined();
    expect(study?.beforeAfter).toBeUndefined();
  });

  it("retains all twelve recent projects with one St Joseph's entry", () => {
    expect(CASE_STUDIES.filter((study) => study.slug === "st-josephs-marist-cape-town")).toHaveLength(1);
    expect(LATEST_PROJECT_SLUGS).toEqual([
      "tcts-autobody-randburg", "afro-muse-hair-and-beauty",
      "angolan-mining-business-forum",
      "impala-platinum-laptop-rollout",
      "campuskey-port-elizabeth",
      "sapath-network-infrastructure",
      "catch-22-connectivity",
      "nomination-italy-waterfront",
      "st-josephs-marist-cape-town", "tiger-brands-boardroom-technology",
      "sun-international-head-office", "capital-air-randburg",
    ]);
    expect(LATEST_PROJECT_SLUGS.every((slug) => getCaseStudy(slug) !== undefined)).toBe(true);
  });

  it("records Nomination Italy's confirmed appointment scope without inferring the appointing party or equipment", () => {
    const study = getCaseStudy("nomination-italy-waterfront");
    expect(study?.location).toBe("V&A Waterfront, Cape Town");
    expect(study?.industry).toBe("Retail & Franchise");
    expect(study?.factual?.scope).toEqual(["On-ground field support", "Connectivity setup", "VoIP setup"]);
    expect(study?.services).toEqual(study?.factual?.scope);
    expect(study?.year).toBeUndefined();
    expect(study?.equipment).toBeUndefined();
    expect(study?.quote).toBeUndefined();
    expect(study?.factual?.scopeMetric).toBeUndefined();
    expect(study?.process).toEqual([]);
    expect(study?.results).toEqual([]);
    expect(study?.gallery).toBeUndefined();
    expect(study?.hero).toMatch(/\/nomination-italy-waterfront-storefront\.webp$/);
    expect(CASE_STUDIES.filter((s) => s.slug === "nomination-italy-waterfront")).toHaveLength(1);
  });

  it("scopes the official Nomination logo to project identity, not equipment or unrelated projects", () => {
    expect(getCaseStudy("nomination-italy-waterfront")?.clientIdentity?.source).toBe("https://www.nomination.com/static/version1794394945/frontend/Nomination/default/it_IT/images/logo.svg");
    for (const slug of LATEST_PROJECT_SLUGS.filter((s) => s !== "nomination-italy-waterfront")) {
      expect(getCaseStudy(slug)?.clientIdentity).toBeUndefined();
    }
  });

  it("preserves Capital Air and Tiger Brands confirmed installation scopes", () => {
    expect(getCaseStudy("capital-air-randburg")?.factual?.scope).toEqual(["32 Hikvision PT CCTV cameras", "Paradox alarm system"]);
    expect(getCaseStudy("tiger-brands-boardroom-technology")?.factual?.scope).toEqual(["Smart board installation", "TVs", "Paradox system"]);
  });

  it("limits Catch 22 to assistance and guest Wi-Fi testing, without asserting installed equipment or results", () => {
    const study = getCaseStudy("catch-22-connectivity");
    expect(study?.factual?.scope).toEqual(["Connectivity solution assistance", "Guest Wi-Fi solution testing"]);
    expect(study?.services).toEqual(study?.factual?.scope);
    expect(study?.industry).toBe("Hospitality");
    expect(study?.location).toBe("Corner Beach Boulevard and Porterfield Road, Table View, Cape Town");
    expect(study?.year).toBeUndefined();
    expect(study?.equipment).toBeUndefined();
    expect(study?.quote).toBeUndefined();
    expect(study?.factual?.scopeMetric).toBeUndefined();
    expect(study?.process).toEqual([]);
    expect(study?.results).toEqual([]);
    expect(study?.gallery).toBeUndefined();
    expect(study?.hero).toMatch(/\/catch-22-exterior\.webp$/);
    expect(CASE_STUDIES.filter((s) => s.slug === "catch-22-connectivity")).toHaveLength(1);
  });

  it("keeps the exact two authorized Tiger installation photos first and the existing detail third", () => {
    const tiger = getCaseStudy("tiger-brands-boardroom-technology");
    expect(tiger?.gallery).toHaveLength(3);
    expect(tiger?.gallery?.slice(0, 2).map(photo => ({ filename: photo.src.split("/").pop(), width: photo.width, height: photo.height, enhanced: photo.enhanced }))).toEqual([
      { filename: "tiger-brands-av-display-camera.webp", width: 1080, height: 1440, enhanced: true },
      { filename: "tiger-brands-av-smart-board-angle.webp", width: 1080, height: 1440, enhanced: true },
    ]);
    expect(tiger?.gallery?.[2]?.src).toMatch(/\/tiger-brands-screen-privacy\.jpg$/);
    expect(tiger?.hero).toMatch(/\/tiger-brands-boardroom-clean\.webp$/);
    expect(tiger?.heroPhoto).toMatchObject({ width: 1080, height: 1440, portrait: true });
    expect(tiger?.gallery?.some(photo => photo.src === tiger.hero)).toBe(false);
    expect(tiger?.results).toEqual([]);
  });

  it("prepends the three authorized Capital Air photos while preserving all four previous shots", () => {
    const study = getCaseStudy("capital-air-randburg");
    expect(study?.gallery).toHaveLength(7);
    expect(study?.gallery?.map(photo => photo.src.split("/").pop())).toEqual([
      "capital-air-warehouse-cctv-cameras.webp", "capital-air-cctv-cabinet-installation.webp", "capital-air-alarm-keypad.webp",
      "capital-air-exterior-close.jpg", "capital-air-exterior-wide.jpg", "capital-air-interior-wide.jpg", "capital-air-cabinet-painted-wall.png",
    ]);
    for (const photo of study?.gallery?.slice(0, 3) ?? []) {
      expect(photo).toMatchObject({ width: 1080, height: 1440, enhanced: true });
    }
    expect(study?.hero).toMatch(/\/capital-air-exterior-hero\.jpg$/);
    expect(study?.factual?.scope).toEqual(["32 Hikvision PT CCTV cameras", "Paradox alarm system"]);
  });

  it("keeps Design Code Interior Designers as Tiger Brands' appointing party only", () => {
    const tiger = getCaseStudy("tiger-brands-boardroom-technology");
    expect(tiger?.summary.startsWith("Appointed by Design Code Interior Designers,")).toBe(true);
    expect(tiger?.factual?.overview.startsWith("Appointed by Design Code Interior Designers,")).toBe(true);
    for (const slug of LATEST_PROJECT_SLUGS.filter((s) => s !== "tiger-brands-boardroom-technology")) {
      expect(JSON.stringify(getCaseStudy(slug))).not.toContain("Design Code Interior Designers");
    }
  });

  it("limits CampusKey to the specific confirmed work, separate from the generic Exmile overview", () => {
    const study = getCaseStudy("campuskey-port-elizabeth");
    expect(study?.client).toBe("CampusKey");
    expect(study?.location).toBe("Port Elizabeth");
    expect(study?.industry).toBe("Student Accommodation");
    expect(study?.factual?.scope).toEqual(["Data environment recabling", "Major data-point cleanup", "CAT6 cabling"]);
    expect(study?.services).toEqual(study?.factual?.scope);
    expect(study?.year).toBeUndefined();
    expect(study?.equipment).toBeUndefined();
    expect(study?.clientIdentity).toBeUndefined();
    expect(study?.quote).toBeUndefined();
    expect(study?.factual?.scopeMetric).toBeUndefined();
    expect(study?.process).toEqual([]);
    expect(study?.results).toEqual([]);
    expect(JSON.stringify(study)).not.toMatch(/Fluke|certif|speed|performance|Radisson|CAT6A|CAT6 \/ CAT6A|interior.design|Wi-Fi installation/i);
    expect(getCaseStudy("exmile-student-accommodation")?.factual).toBeUndefined();
    expect(CASE_STUDIES.filter((s) => s.slug === "campuskey-port-elizabeth")).toHaveLength(1);
  });

  it("attributes CampusKey work to Exmile as connectivity partner rather than direct appointment", () => {
    const study = getCaseStudy("campuskey-port-elizabeth");
    expect(study?.summary.startsWith("Working on behalf of Exmile, CampusKey’s connectivity partner,")).toBe(true);
    expect(study?.factual?.overview.startsWith("Working on behalf of Exmile, CampusKey’s connectivity partner,")).toBe(true);
  });

  it("limits SAPath to the four confirmed services and Cape Town without hospital, equipment or results claims", () => {
    const study = getCaseStudy("sapath-network-infrastructure");
    expect(study?.client).toBe("SAPath");
    expect(study?.location).toBe("Cape Town");
    expect(study?.industry).toBe("Healthcare");
    expect(study?.factual?.scope).toEqual(["Network infrastructure upgrade", "Recabling", "Data points", "Onsite field support"]);
    expect(study?.services).toEqual(study?.factual?.scope);
    expect(study?.year).toBeUndefined();
    expect(study?.equipment).toBeUndefined();
    expect(study?.clientIdentity).toBeUndefined();
    expect(study?.quote).toBeUndefined();
    expect(study?.factual?.scopeMetric).toBeUndefined();
    expect(study?.process).toEqual([]);
    expect(study?.results).toEqual([]);
    expect(study?.gallery).toHaveLength(2);
    expect(study?.hero).toMatch(/\/sapath-site-interior\.webp$/);
    expect(JSON.stringify({ ...study, gallery: undefined })).not.toMatch(/Vincent|Pallotti|hospital|Wi-Fi|speedtest|certification/i);
    expect(CASE_STUDIES.filter((s) => s.slug === "sapath-network-infrastructure")).toHaveLength(1);
  });

  it.each([
    ["sapath-network-infrastructure", ["sapath-wall-mounted-access-point", "sapath-laboratory-corridor-privacy"], [810, 810]],
    ["exmile-student-accommodation", ["student-rollout-labelled-patch-leads", "student-rollout-rack-and-patch-panels", "student-rollout-cabinet-angle", "student-rollout-comms-room-wide"], [810, 810, 810, 1080]],
  ] as const)("keeps the exact authorized gallery assets and dimensions for %s", (slug, names, widths) => {
    const study = getCaseStudy(slug);
    expect(study?.gallery).toHaveLength(names.length);
    names.forEach((name, index) => {
      expect(study?.gallery?.[index]).toMatchObject({
        src: expect.stringMatching(new RegExp(`^/__l5e/assets-v1/[^/]+/${name}\\.webp$`)),
        width: widths[index], height: 1440, enhanced: true,
      });
    });
  });

  it("records Inco Creative as a scoped-and-supplied storage solution without invented outcomes, dates or location", () => {
    const study = getCaseStudy("inco-creative-storage");
    expect(study?.client).toBe("Inco Creative");
    expect(study?.industry).toBe("Creative & Media");
    expect(study?.location).toBe("");
    expect(study?.year).toBeUndefined();
    expect(study?.status).toBeUndefined();
    expect(study?.services).toEqual([
      "Storage solution scoping and supply",
      "High-performance on-prem storage (UGREEN NASync DXP8800 Plus)",
      "Cloud-accessible content storage",
    ]);
    expect(study?.factual?.scope).toEqual(study?.services);
    expect(study?.factual?.overview).toContain("scoped and supplied");
    expect(study?.factual?.overview).toContain("creative editing company");
    expect(study?.process).toEqual([]);
    expect(study?.results).toEqual([]);
    expect(study?.quote).toBeUndefined();
    expect(study?.equipment).toBeUndefined();
    expect(study?.clientIdentity).toBeUndefined();
    expect(study?.hero).toMatch(/\/inco-creative-nas-delivery\.webp$/);
    expect(study?.gallery).toHaveLength(2);
    expect(study?.gallery?.[0]?.src).toMatch(/\/inco-creative-nas-unit\.webp$/);
    expect(JSON.stringify(study)).not.toMatch(/completed|deployed|migrated|award|partner|endorse/i);
    expect(CASE_STUDIES.filter((s) => s.slug === "inco-creative-storage")).toHaveLength(1);
  });

  it("adds the supplied Supermicro storage server to Marist Brothers without inventing outcomes", () => {
    const study = getCaseStudy("marist-brothers-linmeyer");
    expect(study?.services).toContain("On-Prem & Cloud-Accessible Storage Server");
    expect(study?.solution).toContain("scoped and supplied a high-performance on-prem and cloud-accessible storage server");
    expect(study?.solution).toContain("multiple virtual server setups");
    expect(study?.gallery).toHaveLength(1);
    expect(study?.gallery?.[0]?.src).toMatch(/\/marist-supermicro-server-delivery\.webp$/);
    expect(JSON.stringify(study?.results)).not.toMatch(/storage|server|virtual/i);
  });

  it("adds hospitality TV solutions and concepts to the restaurant project without claiming a hotel deployment", () => {
    const study = getCaseStudy("northern-johannesburg-restaurant-av-wifi");
    expect(study?.services).toContain("Hospitality TV Solutions & Concepts");
    expect(study?.solution).toContain("hospitality TV solutions and concepts for restaurants");
    expect(study?.gallery).toHaveLength(1);
    expect(study?.gallery?.[0]?.src).toMatch(/\/hospitality-tv-welcome-concept\.webp$/);
    expect(study?.gallery?.[0]?.caption).toContain("concept");
    expect(JSON.stringify(study)).not.toMatch(/Palazzo|hotel chain|Sun International/i);
  });

  it("includes school halls in projector scope without placing the photographed unit in a specific hall", () => {
    const study = getCaseStudy("projector-installations");
    expect(study?.summary).toContain("classrooms, school halls, training rooms and boardrooms");
    expect(study?.factual?.overview).toContain("classrooms, school halls, training rooms and boardrooms");
    expect(study?.factual?.scope).toContain("Classrooms, school halls, training rooms and boardrooms");
    expect(study?.gallery?.[0]?.caption).toBe("InFocus projector installed by Siyakha");
    expect(JSON.stringify(study?.gallery?.[0])).not.toMatch(/hall/i);
  });
});
describe("fibre and Umlazi café cases", () => {
  it("adds fibre to cabling with its two photos", () => {
    const f = getCaseStudy("fibre-network-projects")!;
    expect(f.summary).toBe("Siyakha supports fibre projects, including work on fibre links and associated network cabinets.");
    expect(f.gallery?.map(g => g.caption)).toEqual(["Network cabinet in a fibre project"]);
    expect(PROJECT_CATEGORY_SLUGS["Specialised Data Cabling"]).toContain("fibre-network-projects");
  });
  it("keeps the café photo off KwaMashu and orders Umlazi gallery finished-first", () => {
    const k = getCaseStudy("kwamashu-training-facility")!;
    expect(k.hero).toBe("");
    expect(k.typeCover).toBeDefined();
    const u = getCaseStudy("57-internet-cafe-umlazi")!;
    expect(u.location).toBe("Umlazi, KwaZulu-Natal");
    expect(u.year).toBe("2014");
    expect(u.gallery?.map(g => g.caption.split(":")[0])).toEqual(["Workstation setup", "Workstation setup", "Work in progress", "Work in progress"]);
    expect(CASE_STUDIES[0].slug).toBe("sun-international-head-office");
    expect(CASE_STUDIES[CASE_STUDIES.length - 1]?.slug).toBe("eve-on-board-guest-wifi-website-voip");
  });
});

describe("Repair Solution archive case", () => {
  it("adds one 2017 cabling entry just before Eve with its single photo", () => {
    const r = getCaseStudy("repair-solution-network-build")!;
    expect(r.year).toBe("2017");
    expect(r.location).toBe("");
    expect(r.gallery?.map(g => g.caption)).toEqual(["Network cabinet and patching from the 2017 project"]);
    expect(PROJECT_CATEGORY_SLUGS["Specialised Data Cabling"]).toContain("repair-solution-network-build");
    expect(CASE_STUDIES[CASE_STUDIES.length - 2].slug).toBe("repair-solution-network-build");
    expect(CASE_STUDIES[0].slug).toBe("sun-international-head-office");
  });
});
