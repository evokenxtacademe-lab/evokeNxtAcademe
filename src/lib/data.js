/**
 * Data access layer.
 * Every component reads content through these functions instead of importing JSON directly,
 * so the static JSON can later be swapped for an API (make these async and wrap callers).
 */
import site from '@/data/site.json';
import hero from '@/data/hero.json';
import locations from '@/data/locations.json';
import about from '@/data/about.json';
import quiz from '@/data/quiz.json';
import journey from '@/data/journey.json';
import modes from '@/data/modes.json';
import schedule from '@/data/schedule.json';
import papers from '@/data/papers.json';
import careers from '@/data/careers.json';
import steps from '@/data/steps.json';
import testimonials from '@/data/testimonials.json';
import gallery from '@/data/gallery.json';
import faq from '@/data/faq.json';
import booking from '@/data/booking.json';

export const getSite = () => site;
export const getHero = () => hero;
export const getLocations = () => locations;
export const getAbout = () => about;
export const getQuiz = () => quiz;
export const getJourney = () => journey;
export const getModes = () => modes;
export const getSchedule = () => schedule;
export const getCareers = () => careers;
export const getSteps = () => steps;
export const getTestimonials = () => testimonials;
export const getGallery = () => gallery;
export const getFaq = () => faq;
export const getBooking = () => booking;

/* ---------- Papers ---------- */
export const getPapersContent = () => papers;
export const getLevels = () => papers.levels;
export const getLevelById = (id) => papers.levels.find((l) => l.id === id) ?? null;

/** All papers, optionally filtered by level id. */
export const getPapers = (levelId) =>
  levelId ? papers.papers.filter((p) => p.level === levelId) : papers.papers;

/** Case-insensitive lookup, returns null when the code does not exist. */
export const getPaperByCode = (code) => {
  if (!code) return null;
  const c = String(code).toUpperCase();
  return papers.papers.find((p) => p.code === c) ?? null;
};

/** Levels with their papers attached, in order. */
export const getPapersByLevel = () =>
  papers.levels.map((level) => ({ ...level, papers: getPapers(level.id) }));

/* ---------- Media ---------- */
export const getMedia = (key) => gallery.media[key] ?? { src: '', label: key, hint: '' };

/* ---------- Locations ---------- */
export const getCentreById = (id) => locations.centres.find((c) => c.id === id) ?? null;
export const getBatches = (filter = {}) =>
  locations.batches.filter((b) =>
    Object.entries(filter).every(([k, v]) => v == null || b[k] === v),
  );
