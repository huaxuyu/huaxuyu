<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  ChevronDown,
  Download,
  Mail,
  MapPin,
  Menu,
  X,
} from "@lucide/vue";
import Publications from "./Publications.vue";
import { publicationYears } from "./publications.js";
import heroImage from "../pic/metabolomics-dopamine-diagonal.webp";
import piThumbnail from "../pic/huaxu-thumbnail.webp";
import {
  labTools,
  newsItems,
  opportunities,
  people,
  researchThemes,
  socialLinks,
  softwareProjects,
} from "./lab.js";

const pages = ["home", "research", "people", "publications", "news", "contact"];
const sectionPages = {
  join: "people",
  software: "research",
  "all-publications": "publications",
  ...Object.fromEntries(publicationYears.map((year) => [`year-${year}`, "publications"])),
};
const anchor = ref(window.location.hash.slice(1));
const activeTab = computed(() => {
  const target = anchor.value;
  if (Object.hasOwn(sectionPages, target)) return sectionPages[target];
  return pages.includes(target) ? target : "home";
});

const menuOpen = ref(false);
const menuButton = ref(null);
const logoUrl = "/favicon.svg";
const pi = people[0];

const closeMenu = () => {
  if (!menuOpen.value) return;
  menuOpen.value = false;
  menuButton.value.focus();
};

const handleHeaderBlur = ({ currentTarget, relatedTarget }) => {
  if (relatedTarget && !currentTarget.contains(relatedTarget)) {
    menuOpen.value = false;
  }
};

const handleHashChange = async () => {
  menuOpen.value = false;
  anchor.value = window.location.hash.slice(1);
  // Wait for Vue to render the destination, including deep links within a page.
  await nextTick();
  const target = anchor.value;
  const id = Object.hasOwn(sectionPages, target) ? target : activeTab.value;
  const destination = document.getElementById(id);
  destination.focus({ preventScroll: true });
  destination.scrollIntoView();
};

onMounted(() => {
  if (window.location.hash) handleHashChange();
  window.addEventListener("hashchange", handleHashChange);
});

onBeforeUnmount(() => window.removeEventListener("hashchange", handleHashChange));
</script>

<template>
  <div class="site-shell" @click="menuOpen = false">
    <header
      class="site-header"
      @keydown.esc="closeMenu"
      @focusout="handleHeaderBlur"
    >
      <div class="wrap header-inner">
        <a class="brand" href="#home">
          <img :src="logoUrl" width="42" height="42" alt="" />
          Yu Lab
        </a>

        <button
          ref="menuButton"
          class="menu-toggle"
          type="button"
          :aria-expanded="menuOpen"
          aria-controls="navigation"
          :aria-label="menuOpen ? 'Close navigation' : 'Open navigation'"
          @click.stop="menuOpen = !menuOpen"
        >
          <X v-if="menuOpen" />
          <Menu v-else />
        </button>
        <nav
          id="navigation"
          :class="{ 'is-open': menuOpen }"
          aria-label="Primary navigation"
        >
          <a
            v-for="page in pages"
            :key="page"
            :href="'#' + page"
            :aria-current="activeTab === page ? 'page' : undefined"
          >
            <Mail v-if="page === 'contact'" :size="17" />
            {{ page[0].toUpperCase() + page.slice(1) }}
          </a>
        </nav>
      </div>
    </header>

    <main :id="activeTab" tabindex="-1">
      <template v-if="activeTab === 'home'">
        <section class="hero">
          <img
            class="hero-art"
            :src="heroImage"
            width="1536"
            height="1024"
            fetchpriority="high"
            alt="Ball-and-stick model of dopamine above an illustrative mass spectrum"
          />
          <div class="wrap">
            <p class="eyebrow">Zhejiang University School of Medicine</p>
            <h1>
              Computational<br />
              metabolomics for<br />
              <span>clinical discovery</span>
            </h1>
            <p class="lead">
              The Yu Lab advances large-scale metabolomics to understand
              cancer and other human diseases.
            </p>
            <div class="hero-actions">
              <a class="button primary" href="#research">
                Explore research <ArrowRight :size="18" />
              </a>
              <a class="button secondary" href="#join">
                Join the lab <ArrowUpRight :size="18" />
              </a>
            </div>
          </div>
        </section>

        <aside class="lab-bar" aria-label="Principal investigator, affiliation and research tools">
          <div class="wrap lab-overview">
            <a class="pi-summary" href="#people">
              <img :src="piThumbnail" alt="" width="90" height="90" />
              <div>
                <span class="kicker">{{ pi.role }}</span>
                <h2>{{ pi.name }} <ArrowUpRight :size="18" /></h2>
                <p>{{ pi.position }}</p>
              </div>
            </a>
            <a class="affiliation" href="#contact">
              <span class="kicker">Affiliation</span>
              <h2>First Affiliated Hospital <ArrowUpRight :size="17" /></h2>
              <p>Zhejiang University · Hangzhou, China</p>
            </a>
            <a
              v-for="tool in labTools"
              :key="tool.name"
              class="lab-tool"
              :href="tool.link"
              target="_blank"
              rel="noreferrer"
            >
              <span class="kicker">{{ tool.type }}</span>
              <h2>{{ tool.name }} <ArrowUpRight :size="17" /></h2>
              <p>{{ tool.purpose }}</p>
            </a>
          </div>
        </aside>

        <section class="wrap content-section">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Research focus</p>
              <h2>From raw spectra to clinical insight</h2>
            </div>
            <a class="text-link" href="#research">
              All research <ArrowRight :size="17" />
            </a>
          </div>
          <p class="section-intro">
            We pair analytical chemistry with computational methods to make
            metabolomics data reproducible, interpretable, and useful for
            translational biomedical research.
          </p>
          <div class="themes">
            <article v-for="theme in researchThemes" :key="theme.title">
              <img :src="theme.image" alt="" loading="lazy" />
              <p class="kicker">{{ theme.kicker }}</p>
              <h3>{{ theme.title }}</h3>
              <p>{{ theme.text }}</p>
            </article>
          </div>
        </section>
      </template>

      <template v-if="activeTab === 'research'">
        <div class="page-intro">
          <div class="wrap">
            <p class="eyebrow">Research</p>
            <h1>Instrumentation, software, and clinical metabolomics</h1>
            <p class="lead">
              The lab develops integrated experimental and computational methods
              for metabolomics, spanning data acquisition, data processing,
              AI-assisted analysis, and biological interpretation.
            </p>
            <a class="text-link" href="#software">
              Methods and software <ChevronDown :size="17" />
            </a>
          </div>
        </div>

        <section id="software" class="tinted content-section" tabindex="-1">
          <div class="wrap">
            <p class="eyebrow">Platforms</p>
            <h2>Selected methods and software</h2>
            <p class="section-intro">
              We develop tools to optimize LC-MS gradients, process raw data,
              annotate metabolites, and correct quantitative bias.
            </p>
            <div class="projects">
              <article v-for="project in softwareProjects" :key="project.name">
                <a class="project-figure" :href="project.image" target="_blank" rel="noreferrer">
                  <img :src="project.image" :alt="project.alt" loading="lazy" />
                </a>
                <h3>{{ project.name }}</h3>
                <p>{{ project.summary }}</p>
                <a
                  class="text-link"
                  :href="project.link"
                  :aria-label="'Learn more about ' + project.name"
                  target="_blank"
                  rel="noreferrer"
                >
                  Learn more <ArrowUpRight :size="16" />
                </a>
              </article>
            </div>
          </div>
        </section>
      </template>

      <template v-if="activeTab === 'people'">
        <div class="page-intro">
          <div class="wrap">
            <p class="eyebrow">People</p>
            <h1>Meet the team</h1>
            <p class="lead">
              The Yu Lab brings together analytical chemists, computational
              scientists, clinical collaborators, and students to make
              metabolomics more reliable and more clinically informative.
            </p>
            <a class="text-link" href="#join">Join the lab <ChevronDown :size="17" /></a>
          </div>
        </div>
        <section class="wrap people">
          <article v-for="person in people" :key="person.name" class="profile">
            <img :src="person.photo" :alt="person.name" />
            <div>
              <p class="kicker">{{ person.role }}</p>
              <h2>{{ person.name }}</h2>
              <p v-if="person.position" class="position">{{ person.position }}</p>
              <p>{{ person.bio }}</p>
              <div v-if="person.cv" class="profile-links">
                <a
                  class="text-link"
                  :href="person.cv"
                  :aria-label="person.name + ' CV'"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Download :size="16" /> CV
                </a>
                <a
                  v-if="person.scholar"
                  class="text-link"
                  :href="person.scholar"
                  target="_blank"
                  rel="noreferrer"
                >
                  <BookOpenCheck :size="17" /> Google Scholar
                </a>
              </div>
              <details>
                <summary>
                  {{ person === pi ? "Scientific background" : "Education" }}
                  <ChevronDown :size="18" />
                </summary>
                <div v-for="item in person.training" :key="item.role" class="training">
                  <span>{{ item.period }}</span>
                  <div>
                    <strong>{{ item.role }}</strong>
                    <p>{{ item.place }}</p>
                    <small v-if="item.supervisor">Research supervisor: {{ item.supervisor }}</small>
                  </div>
                </div>
              </details>
            </div>
          </article>
        </section>

        <section id="join" class="tinted content-section" tabindex="-1">
          <div class="wrap join-layout">
            <div>
              <p class="eyebrow">Opportunities</p>
              <h2>Join the lab</h2>
              <a class="button primary" href="mailto:huaxuyu@zju.edu.cn">
                <Mail :size="17" /> Contact Huaxu
              </a>
            </div>
            <div>
              <p>
                The lab welcomes inquiries from people interested in MS
                metabolomics, computational biology, bioinformatics, clinical
                translation, and open scientific software.
              </p>
              <ul>
                <li v-for="item in opportunities" :key="item">{{ item }}</li>
              </ul>
            </div>
          </div>
        </section>
      </template>

      <Publications v-if="activeTab === 'publications'" :anchor="anchor" />

      <template v-if="activeTab === 'home' || activeTab === 'news'">
        <div v-if="activeTab === 'news'" class="page-intro">
          <div class="wrap">
            <p class="eyebrow">News</p>
            <h1>Updates from Yu Lab</h1>
          </div>
        </div>
        <section class="news-section content-section" :class="{ tinted: activeTab === 'home' }">
          <div class="wrap">
            <div v-if="activeTab === 'home'" class="section-heading">
              <h2>Latest news</h2>
              <a class="text-link" href="#news">All news <ArrowRight :size="17" /></a>
            </div>
            <article v-for="item in newsItems" :key="item.title" class="news-item">
              <div class="news-meta">
                <time :datetime="item.date">{{ item.date }}</time>
                <span>{{ item.category }}</span>
              </div>
              <div>
                <component :is="activeTab === 'home' ? 'h3' : 'h2'">
                  <a :href="item.url" target="_blank" rel="noreferrer">
                    {{ item.title }} <ArrowUpRight :size="18" />
                  </a>
                </component>
                <p>{{ item.text }}</p>
              </div>
            </article>
          </div>
        </section>
      </template>

      <template v-if="activeTab === 'contact'">
        <div class="page-intro">
          <div class="wrap">
            <p class="eyebrow">Contact</p>
            <h1>Get in touch</h1>
            <p class="lead">
              Contact us about collaborations, open positions, or questions
              about our research and software.
            </p>
          </div>
        </div>
        <section class="wrap contact content-section">
          <div>
            <h2><Mail /> Email</h2>
            <a class="text-link" href="mailto:huaxuyu@zju.edu.cn">huaxuyu@zju.edu.cn</a>
            <h2><MapPin /> Location</h2>
            <p>
              The First Affiliated Hospital of Zhejiang University School of Medicine
            </p>
            <p>Hangzhou, Zhejiang, China</p>
          </div>
          <div>
            <h2>Links</h2>
            <a
              v-for="link in socialLinks"
              :key="link.label"
              class="contact-link"
              :href="link.href"
              target="_blank"
              rel="noreferrer"
            >
              <component :is="link.icon" :size="20" />
              {{ link.label }}
              <ArrowUpRight :size="17" />
            </a>
          </div>
        </section>
      </template>
    </main>

    <footer class="site-footer">
      <div class="wrap">
        <div>
          <a class="brand" href="#home">
            <img :src="logoUrl" width="32" height="32" alt="" />
            Yu Lab
          </a>
          <p>Clinical metabolomics and large-scale omics data</p>
        </div>
        <div>
          <p>First Affiliated Hospital, Zhejiang University School of Medicine</p>
          <p>Hangzhou, China</p>
        </div>
        <a href="mailto:huaxuyu@zju.edu.cn">huaxuyu@zju.edu.cn</a>
      </div>
    </footer>
  </div>
</template>
