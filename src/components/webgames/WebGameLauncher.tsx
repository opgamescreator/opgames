import React from 'react';
import { ThemeConfig } from '../../services/themeStore';
import {
  FermiEngine,
  HigherLowerEngine,
  MagnitudleSuiteEngine,
  PriceGuessEngine,
  RankingEngine,
  SizeItUpEngine
} from './EstimationEngines';
import { GeoGamesEngine, HistoryGamesEngine } from './GeoAndHistoryEngines';
import { PopCultureEngine } from './PopCultureEngine';
import { WordLogicEngine } from './WordLogicEngine';

export interface WebGameLauncherProps {
  gameId: string;
  activeTheme?: ThemeConfig;
}

export const WebGameLauncher: React.FC<WebGameLauncherProps> = ({ gameId, activeTheme }) => {
  switch (gameId) {
    case 'magnitudle-size-it-up':
      return <SizeItUpEngine key={gameId} gameId={gameId} activeTheme={activeTheme} />;
    case 'fermi-gg':
      return <FermiEngine key={gameId} gameId={gameId} activeTheme={activeTheme} />;
    case 'magnitudle-hub':
      return <MagnitudleSuiteEngine key={gameId} gameId={gameId} activeTheme={activeTheme} />;
    case 'higher-lower':
    case 'more-or-less':
      return <HigherLowerEngine key={gameId} gameId={gameId} activeTheme={activeTheme} />;
    case 'costcodle':
    case 'housle':
      return <PriceGuessEngine key={gameId} gameId={gameId} activeTheme={activeTheme} />;
    case 'rankle':
    case 'listed':
    case 'factle':
      return <RankingEngine key={gameId} gameId={gameId} activeTheme={activeTheme} />;

    case 'timeguessr':
    case 'chronophoto':
    case 'wikitrivia':
    case 'whentaken':
      return <HistoryGamesEngine key={gameId} gameId={gameId} activeTheme={activeTheme} />;

    case 'tradle':
    case 'travle':
    case 'worldle':
    case 'globle':
    case 'flagle':
    case 'geogrid':
    case 'countryle':
    case 'openguessr':
    case 'foodguessr':
      return <GeoGamesEngine key={gameId} gameId={gameId} activeTheme={activeTheme} />;

    case 'catfishing':
    case 'redactle':
    case 'contexto':
    case 'semantle':
    case 'puzzgrid':
    case 'connections-plus':
    case 'waffle':
    case 'metazooa':
      return <WordLogicEngine key={gameId} gameId={gameId} activeTheme={activeTheme} />;

    case 'framed':
    case 'guessthe-game':
    case 'gamedle':
    case 'bandle':
    case 'spotle':
    case 'pokedoku':
    case 'statle':
    case 'loldle':
    default:
      return <PopCultureEngine key={gameId} gameId={gameId} activeTheme={activeTheme} />;
  }
};
