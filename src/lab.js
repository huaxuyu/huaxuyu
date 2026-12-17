import { BookOpenCheck, Code2, Database, FlaskConical } from "@lucide/vue";
import { piName } from "./publications.js";
import portraitUrl from "../pic/1.png";
import yuePhotoUrl from "../pic/yue_xue_photo.jpg";
import renjiePhotoUrl from "../pic/renjie_cheng.jpg";
import measurementUrl from "../pic/measurement.webp";
import computationUrl from "../pic/computation.webp";
import oncologyUrl from "../pic/oncology.webp";
import cohortsUrl from "../pic/cohorts.webp";
import masscubeUrl from "../pic/masscube.png";
import bagoUrl from "../pic/bago.svg";
import specoraDiagram from "../pic/specora-db-structure.png";
import foldChangeUrl from "../pic/fc.svg";
import cvUrl from "../docs/Huaxu_Yu_CV.pdf";
import yueCvUrl from "../docs/Yue_Xue_CV_2026-07-03.pdf";

export const scholarUrl =
  "https://scholar.google.com/citations?user=tQAb4wkAAAAJ&hl=en&pagesize=100&sortby=pubdate";
const masscubeWebsite = "https://huaxuyu.github.io/masscubedocs/";
const specoraWebsite = "https://specora.masscube.net/";

export const researchThemes = [
  {
    title: "High-Quality MS Data",
    image: measurementUrl,
    kicker: "Analytical chemistry",
    text: "We push the limits of MS data acquisition for broader metabolite detection and characterization.",
  },
  {
    title: "Computational Metabolomics",
    image: computationUrl,
    kicker: "Algorithms & software",
    text: "We develop next-generation algorithms for metabolomics and ensure robust software performance through careful benchmarking.",
  },
  {
    title: "Pancreatic Cancer",
    image: oncologyUrl,
    kicker: "Oncology",
    text: "We aim to understand pancreatic cancer biology through global analysis of the tumor metabolic microenvironment.",
  },
  {
    title: "Large Cohort Studies",
    image: cohortsUrl,
    kicker: "Large-scale metabolomics",
    text: "We perform large-scale metabolomics studies across clinical and population cohorts to uncover disease mechanisms and exposure signatures.",
  },
];

export const labTools = [
  {
    name: "Specora",
    type: "Web platform",
    purpose: "MS/MS library curation",
    summary:
      "A platform for exploring and curating MS/MS libraries that link compounds to their ions and spectra.",
    image: specoraDiagram,
    alt: "Specora’s three-layer database links caffeine to its ions and each ion to its MS/MS spectra.",
    link: specoraWebsite,
  },
  {
    name: "MassCube",
    type: "Python package",
    purpose: "LC–MS data processing",
    summary:
      "A Python framework for end-to-end metabolomics data processing from raw files to phenotype classifiers.",
    image: masscubeUrl,
    alt: "MassCube workflow figure",
    link: masscubeWebsite,
  },
];

export const softwareProjects = [
  ...labTools,
  {
    name: "BAGO",
    summary:
      "Bayesian optimization of LC separation gradients for stronger untargeted metabolomics performance.",
    image: bagoUrl,
    alt: "BAGO project figure",
    link: "https://pubs.acs.org/doi/10.1021/acs.analchem.6c01208",
  },
  {
    name: "Fold-change bias correction",
    summary:
      "Methods to understand and correct quantitative bias caused by nonlinear electrospray ionization responses.",
    image: foldChangeUrl,
    alt: "Fold-change bias correction figure",
    link: "https://pubs.acs.org/doi/10.1021/acs.analchem.0c00246",
  },
];

const huaxuTraining = [
  {
    place: "University of California, Davis",
    role: "Postdoctoral researcher",
    period: "2023.5 - 2026.3",
    supervisor: "Prof. Oliver Fiehn",
  },
  {
    place: "University of British Columbia",
    role: "Ph.D. in Chemistry",
    period: "2019.5 - 2023.4",
    supervisor: "Prof. Tao Huan",
  },
  {
    place: "Zhejiang University",
    role: "B.Sc. in Chemistry, Qiushi Honors Program",
    period: "2014.9 - 2018.6",
  },
];

const yueEducation = [
  {
    place: "College of Life Sciences, Northwest University, Xi'an, Shaanxi, China",
    role: "M.S. in Biotechnology and Engineering",
    period: "2023-2026",
    supervisor: "Prof. Shisheng Sun",
  },
  {
    place:
      "College of Life Sciences, Xi'an University of Arts and Science, Xi'an, Shaanxi, China",
    role: "B.S. in Biological Science",
    period: "2018-2022",
    supervisor: "Prof. Lingling Xu",
  },
];

const renjieEducation = [
  {
    place:
      "School of Forestry and Landscape Architecture, Anhui Agricultural University, Hefei, Anhui, P.R. China",
    role: "M.S. in Forest Protection",
    period: "2020-2025",
    supervisor: "Prof. Fenglin Hu",
  },
  {
    place:
      "School of Forestry and Landscape Architecture, Anhui Agricultural University, Hefei, Anhui, P.R. China",
    role: "B.S. in Forestry",
    period: "2014-2018",
    supervisor: "Prof. Longwa Zhang",
  },
];

export const people = [
  {
    name: piName,
    role: "Principal Investigator",
    position: "Clinical Distinguished Researcher",
    photo: portraitUrl,
    bio:
      "Huaxu is a chemist and software developer specializing in mass spectrometry-based metabolomics. His work integrates analytical chemistry, bioinformatics, and open-source software to generate reliable clinical metabolomics insight.",
    training: huaxuTraining,
    cv: cvUrl,
    scholar: scholarUrl,
  },
  {
    name: "Yue Xue",
    role: "Research Assistant",
    photo: yuePhotoUrl,
    bio:
      "Yue Xue is a graduate student in biological science and software developer specializing in mass spectrometry-based glycoproteomics. His work integrates protein post-translational modification profiling, bioinformatics, and algorithm development to generate reliable insights into protein glycosylation regulation. Going forward, he will dedicate his research to advancing data processing methodologies for mass spectrometry-based metabolomics.",
    training: yueEducation,
    cv: yueCvUrl,
  },
  {
    name: "Renjie Cheng",
    role: "Research Assistant",
    photo: renjiePhotoUrl,
    bio:
      "Renjie Cheng is an analytical engineer specializing in small molecule mass spectrometry. His work combines metabolomics sample preparation, LC-MS/MS detection, and analytical method development to support reliable molecular measurement. In the Yu Lab, he will focus on analytical chemistry, instrumentation, and experimental workflow optimization for mass spectrometry-based metabolomics.",
    training: renjieEducation,
  },
];

export const opportunities = [
  "Students excited by analytical chemistry, clinical data, and software-driven discovery",
  "Postdoctoral researchers with experience in MS, bioinformatics, statistics, or clinical metabolomics",
  "Clinician-scientists and computational collaborators interested in translational metabolomics",
];

export const newsItems = [
  {
    date: "2026",
    title: "BAGO published in Analytical Chemistry",
    url: "https://doi.org/10.1021/acs.analchem.6c01208",
    category: "Publication",
    text: "BAGO introduces a self-optimizing tool for LC-MS gradient design in metabolomics.",
  },
  {
    date: "2025",
    title: "MassCube published in Nature Communications",
    url: "https://doi.org/10.1038/s41467-025-60640-5",
    category: "Publication",
    text: "The MassCube framework supports end-to-end metabolomics data processing and phenotype modeling.",
  },
];

export const socialLinks = [
  {
    label: "Google Scholar",
    href: scholarUrl,
    icon: BookOpenCheck,
  },
  { label: "GitHub", href: "https://github.com/huaxuyu", icon: Code2 },
  { label: "MassCube", href: masscubeWebsite, icon: FlaskConical },
  { label: "Specora", href: specoraWebsite, icon: Database },
];
