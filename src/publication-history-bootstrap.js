import {market} from './data/market.js';
import {createPublicationHistory} from './publication-history.js';

const baseURL=new URL('../',import.meta.url);
let catalog,archiveError=false;
try{
  const response=await fetch(new URL('publications/catalog.json',baseURL));
  if(!response.ok)throw new Error('Archive catalog HTTP '+response.status);
  catalog=await response.json();
}catch(error){catalog={periods:[]};archiveError=true;console.error('Radar publication archive:',error);}
createPublicationHistory({
  catalog,baseURL,archiveError,snapshotId:document.documentElement.dataset.radarPeriod,
  currentPeriod:{id:market.kepOverview.periodEnd.slice(0,7),periodStart:market.kepOverview.periodStart,periodEnd:market.kepOverview.periodEnd}
});
