import React from 'react';
import { useParams } from 'react-router-dom';
import MaisonBenjellounProject from './MaisonBenjellounProject';
import ArribaSurfProject from './ArribaSurfProject';
import SolProject from './SolProject';
import OraProject from './OraProject';
import { NotFoundPage } from './MessagePage';

const pages = new Map([
  ['maison-benjelloun', MaisonBenjellounProject],
  ['arriba-surf-camp', ArribaSurfProject],
  ['sol', SolProject],
  ['ora', OraProject],
]);

function ProjectPage() {
  const { slug } = useParams();
  const Page = pages.get(slug) || NotFoundPage;
  return <Page />;
}

export default ProjectPage;
