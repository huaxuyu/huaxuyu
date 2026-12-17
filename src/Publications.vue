<script setup>
import { computed, nextTick, ref, watch } from "vue";
import { ArrowUpRight, ChevronDown, Search } from "@lucide/vue";
import { scholarUrl } from "./lab.js";
import PublicationAuthors from "./PublicationAuthors.vue";
import { publications, publicationYears } from "./publications.js";

const props = defineProps({ anchor: { type: String, required: true } });
const query = ref("");
const records = publications.map((paper, index) => ({
  ...paper,
  number: publications.length - index,
  searchText: [paper.title, ...paper.authors, paper.venue, paper.year, paper.doi, paper.type]
    .join(" ")
    .toLowerCase(),
  links: [
    { label: "DOI", url: "https://doi.org/" + paper.doi },
    ...(paper.pmid ? [{ label: "PubMed", url: `https://pubmed.ncbi.nlm.nih.gov/${paper.pmid}/` }] : []),
    ...(paper.links ?? []),
  ],
}));

const results = computed(() => {
  if (!query.value.trim()) return records;
  const words = query.value.toLowerCase().trim().split(/\s+/);
  return records.filter((paper) => words.every((word) => paper.searchText.includes(word)));
});

const groups = computed(() =>
  publicationYears
    .map((year) => ({ year, papers: results.value.filter((paper) => paper.year === year) }))
    .filter((group) => group.papers.length)
);

// A year link should always open the complete year, even after a search or browser Back.
const clearSearch = () => {
  query.value = "";
};
watch(() => props.anchor, clearSearch);

const selectYear = async (event) => {
  const id = event.target.value;
  event.target.value = "";
  clearSearch();
  await nextTick();
  if (props.anchor === id) {
    document.getElementById(id).scrollIntoView();
  } else {
    window.location.hash = id;
  }
};
</script>

<template>
  <div class="bibliography">
    <div class="page-intro">
      <div class="wrap section-heading">
        <div>
          <p class="eyebrow">Yu Lab</p>
          <h1>Publications</h1>
        </div>
        <a class="button secondary" :href="scholarUrl" target="_blank" rel="noreferrer">
          Google Scholar <ArrowUpRight :size="17" />
        </a>
      </div>
    </div>

    <div class="jump-bar" role="navigation" aria-label="Publication sections">
      <div class="wrap jump-links">
        <a href="#all-publications" @click="clearSearch">All publications</a>
        <div class="year-links">
          <a
            v-for="year in publicationYears"
            :key="year"
            :href="'#year-' + year"
            @click="clearSearch"
          >{{ year }}</a>
        </div>
        <label class="year-picker">
          <select aria-label="Jump to year" @change="selectYear">
            <option value="" disabled selected>Year</option>
            <option v-for="year in publicationYears" :key="year" :value="'year-' + year">
              {{ year }}
            </option>
          </select>
          <ChevronDown :size="15" />
        </label>
      </div>
    </div>

    <section id="all-publications" class="wrap" aria-label="All publications" tabindex="-1">
      <div class="section-heading">
        <p class="legend">
          <span><b>†</b> Co-first author</span>
          <span><b>*</b> Corresponding author</span>
        </p>
        <label class="search">
          <Search :size="18" />
          <input
            v-model="query"
            type="search"
            aria-label="Search publications by title, author, journal, year or DOI"
            placeholder="Search title, author or journal"
          />
        </label>
      </div>

      <p v-if="query.trim()" class="matches" role="status">
        <template v-if="results.length">
          {{ results.length }} {{ results.length === 1 ? "result" : "results" }}
        </template>
        <template v-else>No publications found</template>
        <button class="text-link" type="button" @click="clearSearch">Clear search</button>
      </p>

      <section
        v-for="group in groups"
        :id="'year-' + group.year"
        :key="group.year"
        class="year-group"
        tabindex="-1"
      >
        <h2>{{ group.year }}</h2>
        <div>
          <article v-for="paper in group.papers" :key="paper.doi">
            <span class="number">{{ paper.number }}.</span>
            <div>
              <h3>
                <a :href="'https://doi.org/' + paper.doi" target="_blank" rel="noreferrer">
                  {{ paper.title }}
                </a>
              </h3>
              <PublicationAuthors :paper="paper" />
              <div class="publication-details">
                <p>
                  <span v-if="paper.type === 'preprint'" class="kind">Preprint</span>
                  <span v-if="paper.type === 'thesis'" class="kind">Doctoral thesis</span>
                  <span v-if="paper.review" class="kind">Review</span>
                  <strong>{{ paper.venue }}</strong>, {{ paper.year }}{{ paper.citation ? ", " + paper.citation : "" }}
                </p>
                <div class="publication-links">
                  <a
                    v-for="link in paper.links"
                    :key="link.url"
                    :href="link.url"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {{ link.label }} <ArrowUpRight :size="14" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
    </section>
  </div>
</template>

<style scoped>
.bibliography {
  --bar: 46px;
  --row-padding: 13px;
  font-size: 0.875rem;
}

.page-intro {
  padding-block: clamp(18px, 1.9vw, 30px);
}

.page-intro::before {
  mask-image: linear-gradient(to bottom, transparent, black 45%);
}

.section-heading {
  align-items: center;
  gap: 10px;
}

.page-intro .eyebrow {
  font-size: 0.66rem;
  margin-bottom: 5px;
}

.page-intro h1 {
  font-size: clamp(2rem, 2.85vw, 2.65rem);
}

.page-intro .button {
  min-height: 40px;
  padding-inline: 16px;
  font-size: 0.85rem;
}

.text-link {
  font-size: 0.84rem;
  padding-inline: 0;
}

.jump-bar {
  position: sticky;
  top: var(--header);
  z-index: 3;
  height: var(--bar);
  background: #fff;
  border-bottom: 1px solid var(--line);
}

.jump-links,
.jump-links a,
.year-links {
  display: flex;
  align-items: center;
}

.jump-links {
  gap: clamp(20px, 2.7vw, 44px);
  height: 100%;
  font-size: 0.86rem;
  font-weight: 680;
}

.jump-links a {
  height: 100%;
}

.jump-links svg,
.year-links {
  color: var(--blue);
}

.jump-links a:hover {
  color: var(--ink);
  box-shadow: 0 2px var(--blue-light);
}

.year-links {
  height: 100%;
  flex: 1;
  justify-content: space-between;
}

.year-links::before {
  content: "";
  height: 22px;
  border-left: 1px solid var(--line);
}

.year-picker {
  display: none;
}

section {
  scroll-margin-top: var(--bar);
}

section :is(a, button, input) {
  scroll-margin-top: calc(var(--bar) + 12px);
}

#all-publications {
  padding-block: 12px 32px;
}

#all-publications .section-heading {
  margin-bottom: 12px;
}

.legend {
  display: flex;
  gap: 3px 14px;
  flex-wrap: wrap;
  font-size: 0.8rem;
  line-height: 1.4;
}

.legend b {
  color: var(--blue-strong);
  font-size: 0.9rem;
  margin-right: 3px;
}

.search {
  display: flex;
  align-items: center;
  gap: 8px;
  width: min(100%, 286px);
  padding-inline: 12px;
  color: var(--blue);
  border-radius: 9px;
  border: 1px solid #ccd7e1;
}

.search:focus-within {
  box-shadow: 0 0 0 2px var(--blue-light);
}

.search input {
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--ink);
  font: inherit;
  font-size: 0.84rem;
  width: 100%;
  min-width: 0;
  height: 36px;
}

.search input::placeholder {
  color: #697689;
}

.matches {
  margin-block: 16px;
}

.matches button {
  margin-left: 8px;
}

.year-group {
  display: grid;
  grid-template-columns: min(10%, 106px) minmax(0, 1fr);
  border-top: 1px solid #cdd9e4;
  align-items: start;
}

.year-group h2 {
  color: var(--blue);
  font-size: clamp(1.15rem, 1.5vw, 1.4rem);
  line-height: 1;
  position: sticky;
  top: calc(var(--header) + var(--bar) + var(--row-padding));
  margin-top: var(--row-padding);
}

.year-group article {
  display: grid;
  grid-template-columns: 2.1rem minmax(0, 1fr);
  padding-block: var(--row-padding);
  overflow-wrap: anywhere;
}

.year-group article + article {
  border-top: 1px solid var(--line);
}

.number {
  color: var(--blue);
  font-weight: 680;
  font-size: 0.83rem;
  line-height: 1.65;
}

h3 {
  margin: 0 0 3px;
  font-size: clamp(1rem, 1.16vw, 1.07rem);
  letter-spacing: -0.016em;
  font-weight: 730;
  line-height: 1.33;
  text-wrap: pretty;
}

.publication-details,
.publication-links {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 3px 14px;
}

.publication-details {
  margin-top: 3px;
  font-size: 0.81rem;
}

.publication-details p {
  line-height: 1.45;
}

.publication-details strong {
  color: var(--ink);
}

.kind {
  color: #666187;
  background: #f2f1fa;
  border-radius: 5px;
  margin-right: 6px;
  display: inline-block;
  padding: 1px 6px;
  font-size: 0.74rem;
  font-weight: 670;
}

.publication-links a {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 0.79rem;
  color: var(--blue);
  font-weight: 700;
}

.publication-links a:hover {
  color: var(--ink);
}

@media (max-width: 899px) {
  .jump-links {
    justify-content: space-between;
  }

  .year-links {
    display: none;
  }

  .year-picker {
    display: flex;
    align-items: center;
    position: relative;
    margin-left: auto;
  }

  select {
    color: var(--blue-strong);
    font: inherit;
    cursor: pointer;
    background: transparent;
    border: 0;
    padding: 10px 21px 10px 0;
    appearance: none;
  }

  .year-picker svg {
    position: absolute;
    pointer-events: none;
    right: 0;
  }
}

@media (max-width: 760px) {
  .bibliography {
    --row-padding: 12px;
  }

  .year-group {
    grid-template-columns: minmax(0, 1fr);
  }

  .search {
    width: 100%;
  }

  .search input {
    font-size: 1rem;
    height: 38px;
  }

  .search input::placeholder {
    font-size: 0.85rem;
  }

  .publication-links a {
    min-height: 24px;
  }

  .year-group h2 {
    position: static;
    margin-top: 14px;
  }
}

@media (max-width: 600px) {
  .page-intro h1 {
    font-size: clamp(1.6rem, 7.4vw, 2rem);
  }

  .page-intro .button {
    padding: 0;
    gap: 3px;
    border: 0;
    background: transparent;
    color: var(--blue-strong);
    font-size: 0.8rem;
  }

  .jump-links {
    gap: 12px;
    font-size: 0.8rem;
  }

  .year-picker {
    margin: 0;
  }

  .legend {
    font-size: 0.76rem;
    column-gap: 10px;
  }

  .year-group article {
    grid-template-columns: 1.57rem minmax(0, 1fr);
  }

  .number {
    font-size: 0.78rem;
  }

  h3 {
    font-size: 0.96rem;
  }

  .publication-details {
    font-size: 0.78rem;
  }
}
</style>
