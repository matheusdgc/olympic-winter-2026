export type BadgeVariant = 'default' | 'primary' | 'gold' | 'green' | 'red' | 'outline'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost'

export type ButtonSize = 'sm' | 'md' | 'lg'

export type ListVariant = 'default' | 'check' | 'arrow' | 'disc'

export type ImageAspect = 'landscape' | 'square' | 'portrait'

export type SectionVariant = 'light' | 'alt' | 'ice' | 'dark' | 'primary'

export type ContainerSize = 'default' | 'sm' | 'lg' | 'xl' | 'full'

export interface NavItem {
  label: string
  to: string
}

export interface FooterLink {
  label: string
  to: string
}

export interface FooterColumn {
  title: string
  links: FooterLink[]
}

export interface CountryFlag {
  code: string
  name: string
}

export interface Sport {
  name: string
  image: string
  to: string
}

export interface Testimonial {
  src: string
  name: string
  designation: string
  quote: string
}
