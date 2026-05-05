import {
  BriefcaseBusiness,
  Building2,
  Droplets,
  Hammer,
  Mail,
  MapPin,
  Paintbrush,
  ShieldCheck,
  Users,
} from 'lucide-react';

export const site = {
  name: '株式会社 森下防水',
  description:
    '東京都江戸川区を拠点に、防水工事・シーリング工事・長尺シート施工・塗装工事を手がける株式会社森下防水の公式サイトです。',
  tel: '03-3674-6153',
  address: '東京都江戸川区一之江1-11-9',
  url: 'https://m-bosui.com',
};

export const navItems = [
  { label: '業務案内', href: '/work' },
  { label: '施工事例', href: '/menu' },
  { label: '採用情報', href: '/contact2' },
  { label: '会社概要', href: '/information' },
  { label: 'ブログ', href: '/blog' },
];

export const services = [
  {
    title: '防水工事',
    english: 'Waterproofing',
    href: '/work#waterproof',
    icon: Droplets,
    image: '/images/24462706_s.jpg',
    text: '屋上・ベランダ・共用部など、雨水が建物に入り込む前に下地から状態を見極めて施工します。',
  },
  {
    title: 'シーリング工事',
    english: 'Sealing',
    href: '/work#sealing',
    icon: ShieldCheck,
    image: '/images/3727372_s.jpg',
    text: '外壁目地や開口部まわりの劣化を補修し、建物の動きに追従する防水ラインを整えます。',
  },
  {
    title: '長尺シート施工',
    english: 'Floor Sheet',
    href: '/work#sheet',
    icon: Hammer,
    image: '/images/23558644_s.jpg',
    text: '廊下・階段・バルコニーの床面を、美観と安全性、メンテナンス性まで考えて仕上げます。',
  },
  {
    title: '塗装工事',
    english: 'Painting',
    href: '/work#painting',
    icon: Paintbrush,
    image: '/images/22875445_s.jpg',
    text: '水の流れや外壁の傷みを踏まえ、建物を守るための塗装を丁寧に提案します。',
  },
];

export const works = [
  {
    title: 'ウレタン防水工事',
    href: '/menu/urethane',
    legacyHref: '/archives/menu-list/ウレタン防水工事',
    image: '/images/23558644_s.jpg',
    tag: 'Roof / Balcony',
  },
  {
    title: '長尺シート施工',
    href: '/menu/sheet',
    legacyHref: '/archives/menu-list/case4',
    image: '/images/24462706_s.jpg',
    tag: 'Common Space',
  },
  {
    title: 'シーリング工事',
    href: '/menu/sealing',
    legacyHref: '/archives/menu-list/case3',
    image: '/images/3727372_s.jpg',
    tag: 'Exterior Wall',
  },
  {
    title: '屋上防水工事2',
    href: '/menu/roof-2',
    legacyHref: '/archives/menu-list/case2',
    image: '/images/34318907_m.jpg',
    tag: 'Waterproofing',
  },
  {
    title: '屋上防水工事1',
    href: '/menu/roof-1',
    legacyHref: '/archives/menu-list/case1',
    image: '/images/34318907_m.jpg',
    tag: 'Waterproofing',
  },
];

export const posts = [
  {
    title: '防水工事で建物の状態を整える対応',
    date: '2026.02.09',
    category: '新着情報',
    href: '/blog/1686',
    legacyHref: '/archives/1686',
  },
  {
    title: 'エンビシート完了のお知らせ',
    date: '2025.06.09',
    category: 'お知らせ',
    href: '/blog/1357',
    legacyHref: '/archives/1357',
  },
  {
    title: '船堀、防水工事完了のお知らせ',
    date: '2023.07.15',
    category: 'お知らせ',
    href: '/blog/824',
    legacyHref: '/archives/824',
  },
  {
    title: 'アスファルト、トーチ工法完了のお知らせ',
    date: '2023.07.05',
    category: 'お知らせ',
    href: '/blog/811',
    legacyHref: '/archives/811',
  },
  {
    title: 'トーチ工法施工経過のお知らせ',
    date: '2023.06.29',
    category: 'お知らせ',
    href: '/blog/795',
    legacyHref: '/archives/795',
  },
  {
    title: '防水工事完了のお知らせ',
    date: '2023.06.26',
    category: 'お知らせ',
    href: '/blog/788',
    legacyHref: '/archives/788',
  },
  {
    title: '【経験不問】防水・シーリング工事の分野で活躍していきませんか？',
    date: '2021.11.08',
    category: 'お知らせ',
    href: '/blog/572',
    legacyHref: '/archives/572',
  },
  {
    title: '防水工事のことなら株式会社森下防水にお任せください！',
    date: '2020.11.12',
    category: 'お知らせ',
    href: '/blog/366',
    legacyHref: '/archives/366',
  },
  {
    title: '9月になり台風シーズンになりました',
    date: '2020.09.10',
    category: 'お知らせ',
    href: '/blog/350',
    legacyHref: '/archives/350',
  },
  {
    title: '防水工事は弊社まで！新たな仲間も募集中！',
    date: '2020.08.21',
    category: 'お知らせ',
    href: '/blog/340',
    legacyHref: '/archives/340',
  },
  {
    title: 'ウレタン防水工事',
    date: '2019.11.18',
    category: 'お知らせ',
    href: '/blog/290',
    legacyHref: '/archives/290',
  },
  {
    title: 'ホームページオープンしました',
    date: '2017.07.02',
    category: 'お知らせ',
    href: '/blog/180',
    legacyHref: '/archives/180',
  },
];

export const companyRows = [
  ['会社名', '株式会社 森下防水'],
  ['所在地', site.address],
  ['電話番号', site.tel],
  ['事業内容', '防水工事、シーリング工事、長尺シート施工、塗装工事'],
  ['対応エリア', '東京都江戸川区を中心に近郊エリア'],
];

export const strengths = [
  {
    title: '現場を読む診断力',
    icon: Building2,
    text: '水の入口、下地の状態、劣化の進み方を確認し、建物ごとに必要な施工を組み立てます。',
  },
  {
    title: '専門工事の一貫対応',
    icon: BriefcaseBusiness,
    text: '防水、シーリング、床シート、塗装を横断して見られるため、部分補修から改修まで相談できます。',
  },
  {
    title: '職人を育てる会社',
    icon: Users,
    text: '経験者だけでなく未経験者も育て、長く現場で通用する技術を継承しています。',
  },
  {
    title: '相談しやすい地域密着',
    icon: MapPin,
    text: '江戸川区に根ざし、建物の小さな不安から工事の見積もりまで柔軟に対応します。',
  },
];

export const contactLinks = [
  { label: 'お問い合わせ', href: '/contact', icon: Mail },
  { label: '採用応募', href: '/contact2', icon: Users },
];
