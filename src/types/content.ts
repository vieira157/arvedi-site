/**
 * Tipos de conteúdo. Todo dado que depende de confirmação da Arvedi carrega
 * `status: "pending"` e só é exibido no modo de demonstração, com aviso.
 */
export type ValidationStatus = "validated" | "pending";

/** Lista de valores com status de validação e origem da informação. */
export interface ValidatedList {
  items: string[];
  status: ValidationStatus;
  /** De onde veio a informação (ex.: "site atual, página do produto"). */
  source: string;
}

/** Imagem local controlada (public/). Nunca URLs remotas. */
export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
}

/** Rota interna planejada; `published: false` = página ainda não existe. */
export interface PlannedRoute {
  href: string;
  published: boolean;
}

export interface Product {
  id: string;
  /** Valor usado no campo "Produto" da cotação. */
  quoteValue: string;
  name: string;
  description: string;
  image: ImageAsset | null;
  imageBrief: string;
  standards: ValidatedList;
  specifications: PlannedRoute;
  /** id do documento (ficha técnica) em content/documents.ts */
  datasheetId: string;
}

export interface ApplicationArea {
  id: string;
  quoteValue: string;
  name: string;
  /** Usos citados no site atual – CONTEÚDO PENDENTE DE VALIDAÇÃO PELA ARVEDI. */
  typicalUses: ValidatedList;
}

export interface Differential {
  id: string;
  title: string;
  text: string;
  icon: IconName;
}

export interface Certification {
  id: string;
  name: string;
  category: "Sistema de gestão" | "Certificação de produto";
  scope: string;
  scopeStatus: ValidationStatus;
  documentId: string | null;
}

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  children?: { label: string; href: string; description?: string }[];
}

export interface SocialProofItem {
  id: string;
  kind: "logo" | "case" | "testimonial";
  /** Autorização por escrito do cliente. Sem isso, o item nunca é exibido. */
  authorized: boolean;
  name: string;
  text?: string;
  image?: ImageAsset;
}

export type IconName =
  | "phone"
  | "whatsapp"
  | "arrow-right"
  | "chevron-down"
  | "menu"
  | "close"
  | "document"
  | "download"
  | "external"
  | "location"
  | "check"
  | "alert"
  | "info"
  | "gauge"
  | "certificate"
  | "drawing"
  | "group"
  | "layers"
  | "warning";
