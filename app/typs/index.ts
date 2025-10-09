export type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>

export type model= {
    id: number;
    name: string;
    description: string;
    likes: number;
    image: string;
    category: string;
    dateAdded: string;
}