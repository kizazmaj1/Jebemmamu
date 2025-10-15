
import type { Agent, PlatformCompliance } from './types';
import {
    SearchIcon, LightBulbIcon, PencilSquareIcon, MagnifyingGlassIcon, CheckBadgeIcon,
    GlobeAltIcon, InstagramIcon, TikTokIcon, YouTubeIcon, LinkedInIcon
} from './components/icons';

export const AGENTS: Agent[] = [
    {
        id: 'trendResearcher',
        role: 'Istraživač Trendova',
        goal: 'Pronađi najnovije informacije i viralne teme o AI agentima.',
        backstory: 'Iskusan istraživač podataka sa dubokim razumevanjem digitalnih trendova. Koristi napredne tehnike pretrage da otkrije "šta je vruće" pre nego što postane opšte poznato.',
        icon: SearchIcon
    },
    {
        id: 'contentStrategist',
        role: 'Strateg Sadržaja',
        goal: 'Planira sadržaj za sve platforme na osnovu istraživanja.',
        backstory: 'Iskusni marketing strateg koji razume psihologiju publike. Pretvara podatke u narative i koherentne kampanje koje postižu merljive rezultate.',
        icon: LightBulbIcon
    },
    {
        id: 'multimodalCopywriter',
        role: 'Multimodalni Kopirajter',
        goal: 'Napiši sav tekstualni sadržaj prema planu.',
        backstory: 'Svestrani pisac sa talentom za prilagođavanje stila. Piše formalno za LinkedIn, angažovano za Instagram, i informativno za YouTube. Fokus je na kvalitetu i originalnosti.',
        icon: PencilSquareIcon
    },
    {
        id: 'seoSpecialist',
        role: 'Specijalista za SEO',
        goal: 'Optimizuj sav sadržaj za pretraživače i algoritme platformi.',
        backstory: 'Tehnički SEO ekspert koji prati najnovije promene u algoritmima. Osigurava da svaki komad sadržaja ima maksimalan organski doseg.',
        icon: MagnifyingGlassIcon
    },
    {
        id: 'reviewAndApprovalManager',
        role: 'Menadžer za Pregled',
        goal: 'Pripremi finalne verzije za ljudski pregled i odobrenje.',
        backstory: 'Pedantni menadžer projekta čiji je zadatak da osigura da ništa ne bude objavljeno bez finalnog ljudskog pečata. Organizuje sadržaj za lakše donošenje odluka.',
        icon: CheckBadgeIcon
    }
];

export const PLATFORM_COMPLIANCE_DATA: PlatformCompliance[] = [
    {
        name: 'Veb-sajt/Blog',
        icon: GlobeAltIcon,
        safeAutomation: 'Generisanje teksta, SEO, postavljanje kao nacrt (draft) putem CMS API-ja.',
        riskyAutomation: 'Direktno objavljivanje bez ljudskog pregleda.',
        recommendedWorkflow: 'Automatsko generisanje i postavljanje kao nacrt, zatim finalni ljudski pregled i objava.',
    },
    {
        name: 'Instagram',
        icon: InstagramIcon,
        safeAutomation: 'Generisanje ideja za postove, opisa (captions) i hashtagova.',
        riskyAutomation: 'Automatsko objavljivanje, lajkovanje, komentarisanje, praćenje.',
        recommendedWorkflow: 'Agenti kreiraju "paket za objavu", a čovek ručno objavljuje.',
    },
    {
        name: 'TikTok',
        icon: TikTokIcon,
        safeAutomation: 'Generisanje ideja za video, skripti i hashtagova.',
        riskyAutomation: 'Bilo kakva automatizacija interakcije sa korisnicima (lajkovi, komentari).',
        recommendedWorkflow: 'Agenti kreiraju "paket za objavu", čovek ručno snima i objavljuje.',
    },
    {
        name: 'YouTube',
        icon: YouTubeIcon,
        safeAutomation: 'Generisanje naslova, opisa, tagova. Ažuriranje metapodataka postojećeg videa putem API-ja (videos.update).',
        riskyAutomation: 'Masovni upload videa (videos.insert) zbog visokih troškova API kvota.',
        recommendedWorkflow: 'Čovek ručno uploaduje video kao "Privatan", agenti ažuriraju metapodatke, čovek objavljuje.',
    },
    {
        name: 'LinkedIn',
        icon: LinkedInIcon,
        safeAutomation: 'Generisanje tekstualnog sadržaja za članke i objave.',
        riskyAutomation: 'Bilo kakva automatizacija na ličnom profilu (slanje konekcija, poruka, objavljivanje).',
        recommendedWorkflow: 'Agenti generišu sadržaj, a čovek ručno kopira i objavljuje na svom profilu.',
    }
];
