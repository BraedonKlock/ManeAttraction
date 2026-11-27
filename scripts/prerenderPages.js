import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const projectRootDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const clientBuildDirectory = path.join(projectRootDirectory, 'dist');
const serverBuildDirectory = path.join(projectRootDirectory, 'dist-server');
const HEAD_CLOSING_TAG = '</head>';
const EMPTY_ROOT_ELEMENT = '<div id="root"></div>';

function assertTemplateContains(htmlTemplate, requiredMarkup) {
  if (!htmlTemplate.includes(requiredMarkup)) {
    throw new Error(`The client index.html is missing the required markup: ${requiredMarkup}`);
  }
}

function composePageDocument(htmlTemplate, { headMarkup, applicationMarkup }) {
  return htmlTemplate
    .replace(HEAD_CLOSING_TAG, () => `${headMarkup}\n${HEAD_CLOSING_TAG}`)
    .replace(EMPTY_ROOT_ELEMENT, () => `<div id="root">${applicationMarkup}</div>`);
}

async function writeOutputFile(relativeOutputPath, fileContents) {
  const absoluteOutputPath = path.join(clientBuildDirectory, relativeOutputPath);
  await mkdir(path.dirname(absoluteOutputPath), { recursive: true });
  await writeFile(absoluteOutputPath, fileContents);
}

async function prerenderPages() {
  const serverEntryModuleUrl = pathToFileURL(path.join(serverBuildDirectory, 'entry-server.js')).href;
  const { buildPrerenderedPages, buildSitemapXml } = await import(serverEntryModuleUrl);
  const htmlTemplate = await readFile(path.join(clientBuildDirectory, 'index.html'), 'utf8');

  assertTemplateContains(htmlTemplate, HEAD_CLOSING_TAG);
  assertTemplateContains(htmlTemplate, EMPTY_ROOT_ELEMENT);

  const { indexablePages, notFoundPage } = buildPrerenderedPages();

  await Promise.all(
    indexablePages.map((prerenderedPage) =>
      writeOutputFile(path.join(prerenderedPage.outputPath, 'index.html'), composePageDocument(htmlTemplate, prerenderedPage)),
    ),
  );
  await writeOutputFile(notFoundPage.outputFileName, composePageDocument(htmlTemplate, notFoundPage));

  const buildDate = new Date().toISOString().slice(0, 10);
  await writeOutputFile('sitemap.xml', buildSitemapXml(buildDate));

  await rm(serverBuildDirectory, { recursive: true, force: true });

  console.log(`Prerendered ${indexablePages.length} pages, 404.html and sitemap.xml`);
}

await prerenderPages();
