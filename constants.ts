import { Channel } from './types';

const RAKUTEN_CHANNELS: Channel[] = [
  {
    id: '5-minute-craft',
    name: '5-Minute Craft',
    url: 'https://soul-5mincrafteng-rakuten.amagi.tv/playlist.m3u8',
    group: 'Lifestyle'
  },
  {
    id: 'bbc-top-gear-rakuten',
    name: 'BBC Top Gear',
    url: 'https://amg00793-amg00793c49-rakuten-fi-5848.playouts.now.amagi.tv/playlist.m3u8',
    group: 'Entertainment'
  },
  {
    id: 'top-gear-pluto',
    name: 'Top Gear',
    url: 'http://cfd-v4-service-channel-stitcher-use1-1.prd.pluto.tv/stitch/hls/channel/64c1093824ade50008bd117f/master.m3u8',
    group: 'Entertainment'
  },
  {
    id: 'come-dine-with-me',
    name: 'Come Dine With Me',
    url: 'https://amg00654-itv-amg00654c2-rakuten-uk-1281.playouts.now.amagi.tv/playlist/amg00654-itvstudiosfast-comedinewithmeukglobal-rakutenuk/playlist.m3u8',
    group: 'Entertainment'
  },
  {
    id: 'dont-tell-the-bride',
    name: 'Don\'t Tell The Bride',
    url: 'https://lds-donttellbride-rakuten.amagi.tv/playlist.m3u8',
    group: 'Entertainment'
  },
  {
    id: 'intravel',
    name: 'InTravel',
    url: 'https://amg00861-amg00861c10-rakuten-uk-3152.playouts.now.amagi.tv/playlist.m3u8',
    group: 'Lifestyle'
  },
  {
    id: 'nature-time',
    name: 'NatureTime',
    url: 'https://bamusa-naturetime-emea-eng-rakuten.amagi.tv/playlist.m3u8',
    group: 'Documentary'
  },
  {
    id: 'rakuten-action',
    name: 'Rakuten TV Action',
    url: 'https://bca5a421a70c46ad911efd0a4767c4bf.mediatailor.eu-west-1.amazonaws.com/v1/master/0547f18649bd788bec7b67b746e47670f558b6b2/production-LiveChannel-6075/master.m3u8',
    group: 'Movies'
  },
  {
    id: 'rakuten-comedy',
    name: 'Rakuten TV Comedy',
    url: 'https://a300af98e00746e2acf2346f43e47bd1.mediatailor.eu-west-1.amazonaws.com/v1/master/0547f18649bd788bec7b67b746e47670f558b6b2/production-LiveChannel-6191/master.m3u8',
    group: 'Movies'
  },
  {
    id: 'rakuten-drama',
    name: 'Rakuten TV Drama',
    url: 'https://d7e8ee3c924d4305a0c1840fe94c5d36.mediatailor.eu-west-1.amazonaws.com/v1/master/0547f18649bd788bec7b67b746e47670f558b6b2/production-LiveChannel-6102/master.m3u8',
    group: 'Movies'
  },
  {
    id: 'rakuten-family',
    name: 'Rakuten TV Family',
    url: 'https://758ee983d61e400381dea6fa8154f4e0.mediatailor.eu-west-1.amazonaws.com/v1/master/0547f18649bd788bec7b67b746e47670f558b6b2/production-LiveChannel-6227/master.m3u8',
    group: 'Movies'
  },
  {
    id: 'true-crime-now',
    name: 'True Crime Now',
    url: 'https://amg00376-magellan-amg00376c11-rakuten-us-1700.playouts.now.amagi.tv/playlist/amg00376-magellantv-truecrimenowww-rakutenus/playlist.m3u8',
    group: 'Documentary'
  },
  {
    id: 'world-of-love-island',
    name: 'World of Love Island',
    url: 'https://worldofloveisland-rakuten.amagi.tv/playlist.m3u8',
    group: 'Entertainment'
  }
];

const NEW_FRENCH_CHANNELS: Channel[] = [
    {id: 'France24.fr', name: 'France 24', url: 'https://live.france24.com/hls/live/2037222-b/F24_AR_HI_HLS/master_5000.m3u8', group: 'News'},
    {id: 'TraceUrban.fr', name: 'Trace Urban', url: 'https://lightning-traceurban-samsungau.amagi.tv/playlist.m3u8', group: 'Music'},
    {id: 'LEquipe.fr', name: 'L\'Equipe', url: 'https://dshn8inoshngm.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-gac2i63dmu8b7/LEquipe_FR.m3u8', group: 'Sports'},
    {id: 'FashionTVEurope.fr', name: 'FashionTV Europe', url: 'https://68f1accef2154d2195cae87dec183843.mediatailor.us-east-1.amazonaws.com/v1/master/44f73ba4d03e9607dcd9bebdcb8494d86964f1d8/RakutenTV-eu_FashionTV/playlist.m3u8', group: 'Lifestyle'},
    {id: 'TraceSportStars.fr', name: 'Trace Sport Stars', url: 'https://lightning-tracesport-samsungau.amagi.tv/playlist.m3u8', group: 'Sports'},
    {id: 'SportenFrance.fr', name: 'Sport en France', url: 'https://sp1564435593.mytvchain.info/live/sp1564435593/index.m3u8', group: 'Sports'},
    {id: 'EuronewsEnglish.fr', name: 'Euronews English', url: 'https://a-cdn.klowdtv.com/live3/euronews_720p/playlist.m3u8', group: 'News'},
    {id: 'WildSideTV.fr', name: 'Wild Side TV', url: 'https://versatile-wildsidetv-1-fr.samsung.wurl.tv/playlist.m3u8', group: 'Movies'},
    {id: 'TraceLatina.fr', name: 'Trace Latina', url: 'https://amg01131-tracetv-tracelatina-glewed-vtnk7.amagi.tv/playlist.m3u8', group: 'Music'},
    {id: 'RTFrance.fr', name: 'RT France', url: 'https://rt-fra.rttv.com/dvr/rtfrance/playlist.m3u8', group: 'News'},
    {id: 'LeFigaroTVIledeFrance.fr', name: 'Le Figaro TV Ile-de-France', url: 'https://figarotv-live.freecaster.com/live/freecaster/figarotv.m3u8', group: 'General'},
    {id: 'AfricanewsEnglish.fr', name: 'Africanews English', url: 'https://d35j504z0x2vu2.cloudfront.net/v1/master/0bc8e8376bd8417a1b6761138aa41c26c7309312/africanews/africanews-en.m3u8', group: 'News'},
    {id: 'T18.fr', name: 'T18', url: 'https://raw.githubusercontent.com/Paradise-91/ParaTV/main/streams/t18/t18-dm.m3u8', group: 'General'},
    {id: '4Sports.fr', name: '4 Sports', url: 'https://pepsi.abntv.live/hls/4spstream.m3u8', group: 'Sports'},
    {id: '4Kurd.fr', name: '4Kurd', url: 'https://4kuhls.persiana.live/hls/stream.m3u8', group: 'Music'},
    {id: 'BFM2.fr', name: 'BFM2', url: 'https://d1ib1gsg71oarf.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-scp7wda722jph/BFM2_FR.m3u8', group: 'News'},
    {id: 'XilamTV.fr', name: 'XilamTV', url: 'https://xilam-animation-1-fr.samsung.wurl.tv/playlist.m3u8', group: 'Animation'},
    {id: 'VosgesTV.fr', name: 'Vosges TV', url: 'https://vosgestv.live-kd.com/live/vosgestv/vosgestv/playlist.m3u8', group: 'General'},
    {id: 'viaTelePaese.fr', name: 'viaTelePaese', url: 'https://srv.webtvmanager.fr:3970/live/viatelepaeselive.m3u8', group: 'General'},
    {id: 'ViaOccitanie.fr', name: 'ViaOccitanie', url: 'https://streamer01.myvideoplace.tv/streamer02/hls/MDS_VIA_PAD_301117.m3u8', group: 'General'},
    {id: 'ViaMatele.fr', name: 'ViaMatele', url: 'https://5dd226f8f01e8.streamlock.net/via-matele-live/matelelive_1080/playlist.m3u8', group: 'General'},
    {id: 'TVFinance.fr', name: 'TV Finance', url: 'https://strhlslb01.streamakaci.tv/str_tvfinance_tvfinance/str_tvfinance_multi/playlist.m3u8', group: 'Business'},
    {id: 'TV7Colmar.fr', name: 'TV7 Colmar', url: 'https://tv7.live-kd.com/live/tv7/livestream/playlist.m3u8', group: 'General'},
    {id: 'TV5MondeStyle.fr', name: 'TV5Monde Style', url: 'https://ott.tv5monde.com/Content/HLS/Live/channel(style1)/variant.m3u8', group: 'Lifestyle'},
    {id: 'TV5MondeInfo.fr', name: 'TV5Monde Info', url: 'https://ott.tv5monde.com/Content/HLS/Live/channel(info)/variant.m3u8', group: 'News'},
    {id: 'TV3V.fr', name: 'TV3V', url: 'https://tv3v.live-kd.com/live/tv3v/livestream/index.m3u8', group: 'General'},
    {id: 'RMCStory.fr', name: 'RMC Story', url: 'https://viamotionhsi.netplus.ch/live/eds/numero23/browser-HLS8/numero23.m3u8', group: 'General'},
    {id: 'RMCDecouverte.fr', name: 'RMC Decouverte', url: 'https://viamotionhsi.netplus.ch/live/eds/rmcdecouverte/browser-HLS8/rmcdecouverte.m3u8', group: 'General'},
    {id: 'QwestTV.fr', name: 'Qwest TV', url: 'https://amg00447-qwesttv-qwestjazz-cineverse-ve12d.amagi.tv/playlist/amg00447-qwesttv-qwestjazz-cineverse/playlist.m3u8', group: 'Music'},
    {id: 'P2MTV.fr', name: 'P2M TV', url: 'https://vdo2.pro-fhi.net:3207/stream/play.m3u8', group: 'Music'},
    {id: 'MuseumTVFrench.fr', name: 'Museum TV French', url: 'https://rakutenaa-museumtv-fr-rakuten-nilyp.amagi.tv/playlist/rakutenAA-museumtv-fr-rakuten/playlist.m3u8', group: 'Culture'},
    {id: 'Motorsporttv.fr', name: 'Motorsport.tv', url: 'https://25dee28f.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWV1X01vdG9yc3BvcnR0di0xX0hMUw/playlist.m3u8', group: 'Sports'},
    {id: 'MoselleTV.fr', name: 'Moselle TV', url: 'https://live.creacast.com/mirabelletv/smil:mirabelletv.smil/playlist.m3u8', group: 'General'},
    {id: 'LittoralFMTV.fr', name: 'Littoral FM TV', url: 'https://live.creacast.com/littoralfm-ch1/stream/playlist.m3u8', group: 'Music'},
    {id: 'LCI.fr', name: 'LCI', url: 'https://raw.githubusercontent.com/ipstreet312/freeiptv/master/ressources/btv/py/lci1.m3u8', group: 'News'},
    {id: 'KTO.fr', name: 'KTO', url: 'https://live-kto.akamaized.net/hls/live/2033284/KTO/master.m3u8', group: 'Religious'},
    {id: 'KozoomTV.fr', name: 'Kozoom TV', url: 'https://streams2.sofast.tv/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/fdd6f243-f971-4a1a-9510-97ac01d6b37f/manifest.m3u8', group: 'Sports'},
    {id: 'HANDICAPTV.fr', name: 'HANDICAP TV', url: 'https://srv.webtvmanager.fr:3697/stream/play.m3u8', group: 'Lifestyle'},
    {id: 'Gulli.fr', name: 'Gulli', url: 'https://viamotionhsi.netplus.ch/live/eds/gulli/browser-HLS8/gulli.m3u8', group: 'Kids'},
    {id: 'France5.fr', name: 'France 5', url: 'https://viamotionhsi.netplus.ch/live/eds/france5hd/browser-dash/france5hd.mpd', group: 'General'},
    {id: 'France2.fr', name: 'France 2', url: 'https://viamotionhsi.netplus.ch/live/eds/france2hd/browser-dash/france2hd.mpd', group: 'General'},
    {id: 'FashionTVUHD.fr', name: 'FashionTV UHD', url: 'https://fash2043.cloudycdn.services/slive/ftv_ftv_4k_hevc_73d_42080_default_466_hls.smil/playlist.m3u8', group: 'Lifestyle'},
    {id: 'Equidia.fr', name: 'Equidia', url: 'https://raw.githubusercontent.com/Paradise-91/ParaTV/main/streams/equidia/live2.m3u8', group: 'Sports'},
    {id: 'CNews.fr', name: 'CNews', url: 'https://viamotionhsi.netplus.ch/live/eds/itele/browser-HLS8/itele.m3u8', group: 'News'},
    {id: 'Cherie25.fr', name: 'Cherie 25', url: 'https://cherie25.nrjaudio.fm/hls/live/2038375/c25/master.m3u8', group: 'General'},
    {id: 'BIPTV.fr', name: 'BIP TV', url: 'https://www.biptv.tv/live/biptvstream.m3u8', group: 'General'},
    {id: 'BFMLyon.fr', name: 'BFM Lyon', url: 'https://live-cdn-bfmtvlyo-euw1.bfmtv.bct.nextradiotv.com/master.m3u8', group: 'News'},
    {id: 'AlpedHuezTV.fr', name: 'Alpe d\'Huez TV', url: 'https://edge13.vedge.infomaniak.com/livecast/ik:adhtv/manifest.m3u8', group: 'General'},
    {id: 'AfricanewsFrench.fr', name: 'Africanews French', url: 'https://cdn-euronews.akamaized.net/live/eds/africanews-fr/25050/index.m3u8', group: 'News'},
    {id: 'ADNTVPlus.fr', name: 'ADN TV+', url: 'https://d3b73b34o7cvkq.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-gz2sgqzp076kf/adn.m3u8', group: 'Animation'},
    {id: '20MinutesTV.fr', name: '20 Minutes TV', url: 'https://live-20minutestv.digiteka.com/1961167769/index.m3u8', group: 'General'},
    {id: 'Weo.fr', name: 'Weo', url: 'https://live.digiteka.com/1/WGQ1NnhEN0lzM0NU/dk1EOHhw/hls/live/playlist.m3u8', group: 'General'},
    {id: 'W9.fr', name: 'W9', url: 'https://viamotionhsi.netplus.ch/live/eds/w9/browser-dash/w9.mpd', group: 'Entertainment'},
    {id: 'TZiK.fr', name: 'TZiK', url: 'https://54627d4fc5996.streamlock.net/tzik/tzik/chunklist.m3u8', group: 'Music'},
    {id: 'TVVendee.fr', name: 'TV Vendee', url: 'https://raw.githubusercontent.com/azgaresncf/strm2hls/main/streams/TVVendee.m3u8', group: 'General'},
    {id: 'TVR.fr', name: 'TVR', url: 'https://streamtv.cdn.dvmr.fr/TVR/ngrp:tvr.stream_all/master.m3u8', group: 'General'},
    {id: 'TV7Bordeaux.fr', name: 'TV7 Bordeaux', url: 'https://live.digiteka.com/1/RVNZMmJtUURmd09I/U0dNU0tk/hls/live/playlist.m3u8', group: 'General'},
    {id: 'TV5MondeFranceBelgiumSwitzerlandMonaco.fr', name: 'TV5Monde FBSM', url: 'https://ott.tv5monde.com/Content/HLS/Live/channel(fbs)/variant.m3u8', group: 'General'},
    {id: 'TV5MondeEurope.fr', name: 'TV5Monde Europe', url: 'https://ott.tv5monde.com/Content/HLS/Live/channel(europe)/variant.m3u8', group: 'General'},
    {id: 'TMC.fr', name: 'TMC', url: 'https://viamotionhsi.netplus.ch/live/eds/tmc/browser-HLS8/tmc.m3u8', group: 'General'},
    {id: 'TFX.fr', name: 'TFX', url: 'https://viamotionhsi.netplus.ch/live/eds/nt1/browser-dash/nt1.mpd', group: 'General'},
    {id: 'TF1SeriesFilms.fr', name: 'TF1 Series Films', url: 'https://viamotionhsi.netplus.ch/live/eds/hd1/browser-HLS8/hd1.m3u8', group: 'Movies'},
    {id: 'TF1.fr', name: 'TF1', url: 'https://viamotionhsi.netplus.ch/live/eds/tf1hd/browser-dash/tf1hd.mpd', group: 'Entertainment'},
    {id: 'Telenantes.fr', name: 'Telenantes', url: 'https://raw.githubusercontent.com/azgaresncf/strm2hls/main/streams/Telenantes.m3u8', group: 'General'},
    {id: 'PuissanceTV.fr', name: 'Puissance TV', url: 'https://event.vedge.infomaniak.com/livecast/ik:puissancetelevision/manifest.m3u8', group: 'General'},
    {id: 'MyZenTV.fr', name: 'MyZen TV', url: 'https://cdn-ue1-prod.tsv2.amagi.tv/linear/amg01255-secomcofites-my-myzen-en-plex/playlist.m3u8', group: 'Lifestyle'},
    {id: 'M6.fr', name: 'M6', url: 'https://viamotionhsi.netplus.ch/live/eds/m6hd/browser-dash/m6hd.mpd', group: 'Entertainment'},
    {id: 'LEspritSorcierTV.fr', name: 'L\'Esprit Sorcier TV', url: 'https://194270.global.ssl.fastly.net/63b43410861d94a9eee067fb/live_947330308dd911edb85c8181cb9b11a8/index.m3u8', group: 'Education'},
    {id: 'LCP.fr', name: 'LCP', url: 'https://viamotionhsi.netplus.ch/live/eds/lcp/browser-HLS8/lcp.m3u8', group: 'Legislative'},
    {id: 'GenerationsTV.fr', name: 'Generations TV', url: 'https://event.vedge.infomaniak.com/livecast/ik:generation-tv/manifest.m3u8', group: 'Music'},
    {id: 'FunRadio.fr', name: 'Fun Radio', url: 'https://livevideo.infomaniak.com/streaming/livecast/funradiovisionhd/playlist.m3u8', group: 'Music'},
    {id: 'France4.fr', name: 'France 4', url: 'https://viamotionhsi.netplus.ch/live/eds/france4hd/browser-dash/france4hd.mpd', group: 'General'},
    {id: 'France3.fr', name: 'France 3', url: 'https://viamotionhsi.netplus.ch/live/eds/france3hd/browser-dash/france3hd.mpd', group: 'General'},
    {id: 'EuronewsGerman.fr', name: 'Euronews German', url: 'http://cfd-v4-service-channel-stitcher-use1-1.prd.pluto.tv/stitch/hls/channel/6639d7d4b18d700008da5316/master.m3u8', group: 'News'},
    {id: 'EuronewsFrench.fr', name: 'Euronews French', url: 'http://cfd-v4-service-channel-stitcher-use1-1.prd.pluto.tv/stitch/hls/channel/60d35bcaf1ff4a00078af0a6/master.m3u8', group: 'News'},
    {id: 'DBMTV.fr', name: 'DBM TV', url: 'https://dbmtv.vedge.infomaniak.com/livecast/dbmtv/playlist.m3u8', group: 'Music'},
    {id: 'CStar.fr', name: 'C Star', url: 'https://viamotionhsi.netplus.ch/live/eds/d17/browser-HLS8/d17.m3u8', group: 'Entertainment'},
    {id: 'CanalJ.fr', name: 'Canal J', url: 'https://viamotionhsi.netplus.ch/live/eds/canalj/browser-HLS8/canalj.m3u8', group: 'Kids'},
    {id: 'Canal32.fr', name: 'Canal 32', url: 'https://event.vedge.infomaniak.com/livecast/ik:canal32_4/manifest.m3u8', group: 'General'},
    {id: 'BFMVar.fr', name: 'BFM Var', url: 'https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_TOULONVAR/index.m3u8', group: 'News'},
    {id: 'BFMTV.fr', name: 'BFM TV', url: 'https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_TV/index.m3u8?end=END&start=LIVE', group: 'News'},
    {id: 'BFMTechCo.fr', name: 'BFM Tech & Co', url: 'https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_TECHANDCO/index.m3u8', group: 'Business'},
    {id: 'BFMParisIledeFrance.fr', name: 'BFM Paris Ile-de-France', url: 'https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_PARIS/index.m3u8', group: 'News'},
    {id: 'BFMNormandie.fr', name: 'BFM Normandie', url: 'https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_NORMANDIE/index.m3u8', group: 'News'},
    {id: 'BFMMarseille.fr', name: 'BFM Marseille', url: 'https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_MARSEILLEPROV/index.m3u8', group: 'News'},
    {id: 'BFMGrandLittoral.fr', name: 'BFM Grand Littoral', url: 'https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFMGRANDLITTORAL/index.m3u8', group: 'News'},
    {id: 'BFMGrandLille.fr', name: 'BFM Grand Lille', url: 'https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFMGRANDLILLE/index.m3u8', group: 'News'},
    {id: 'BFMDICIHauteProvence.fr', name: 'BFM DICI Haute-Provence', url: 'https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_DICI_HAUTEPROVENCE/index.m3u8', group: 'News'},
    {id: 'BFMDICIAlpesduSud.fr', name: 'BFM DICI Alpes du Sud', url: 'https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_DICI_ALPESDUSUD/index.m3u8', group: 'News'},
    {id: 'BFMCotedAzur.fr', name: 'BFM Cote d\'Azur', url: 'https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_NICECOTEDAZUR/index.m3u8', group: 'News'},
    {id: 'BFMBusiness.fr', name: 'BFM Business', url: 'https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_BUSINESS/index.m3u8', group: 'Business'},
    {id: 'BFMAlsace.fr', name: 'BFM Alsace', url: 'https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_ALSACE/index.m3u8', group: 'General'},
    {id: 'AssembleeNationale.fr', name: 'Assemblee Nationale', url: 'http://anorigin.vodalys.com/live/live36/index36_12856975.m3u8', group: 'News'},
    {id: 'arte.fr', name: 'arte', url: 'https://artesimulcast.akamaized.net/hls/live/2031003/artelive_fr/index.m3u8', group: 'Entertainment'},
    {id: 'AntenneReunion.fr', name: 'Antenne Reunion', url: 'https://live-antenne-reunion.zeop.tv/live/c3eds/antreunihd/hls_fta/antreunihd.m3u8', group: 'General'},
    {id: 'Animaux.fr', name: 'Animaux', url: 'https://viamotionhsi.netplus.ch/live/eds/animaux/browser-HLS8/animaux.m3u8', group: 'Documentary'},
    {id: 'Africa24Sport.fr', name: 'Africa 24 Sport', url: 'https://africa24.vedge.infomaniak.com/livecast/ik:africa24sport/manifest.m3u8', group: 'Sports'},
    {id: 'Africa24.fr', name: 'Africa 24', url: 'https://africa24.vedge.infomaniak.com/livecast/ik:africa24/manifest.m3u8', group: 'News'},
    {id: 'AB1.fr', name: 'AB1', url: 'https://viamotionhsi.netplus.ch/live/eds/ab1/browser-HLS8/ab1.m3u8', group: 'Entertainment'},
    {id: '6ter.fr', name: '6ter', url: 'https://viamotionhsi.netplus.ch/live/eds/6ter/browser-HLS8/6ter.m3u8', group: 'Entertainment'},
    { id: 'NRJ12.fr', name: 'NRJ 12', url: 'https://live.nrj.fr/nrj12_hls', group: 'General' },
    { id: 'Caillou.fr', name: 'Caillou', url: 'https://do7nccdsswstc.cloudfront.net/v1/manifest/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-1aso0bc668saa/a5233c83-f772-4a81-959a-45ec7877ef61/5.m3u8', group: 'Kids' },
    { id: 'Cine Western', name: 'Cine Western', url: 'https://amg00711-zylo-amg00711c8-rakuten-uk-2686.playouts.now.amagi.tv/playlist/amg00711-zylofast-cinewestern-rakutenuk/playlist.m3u8', group: 'Movies' },
    { id: 'Rakuten Film Action', name: 'Rakuten Film Action', url: 'https://01ac9352fbfa4204998783d41f9b1a2e.mediatailor.eu-west-1.amazonaws.com/v1/master/0547f18649bd788bec7b67b746e47670f558b6b0/production-LiveChannel-6068/master.m3u8', group: 'Movies' }
];


export const CHANNELS: Channel[] = [...NEW_FRENCH_CHANNELS, ...RAKUTEN_CHANNELS];