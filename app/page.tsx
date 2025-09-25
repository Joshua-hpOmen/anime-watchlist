import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Play } from "lucide-react"
import Chatbot from "./_components/chatbot"

const currentlyWatching = {
  title: "Hunter x Hunter",
  description:
    "A young boy named Gon discovers that his father, who left him at a young age, is actually a world-renowned Hunter, a licensed professional who specializes in fantastical pursuits. Gon embarks on a journey to become a Hunter and find his father.",
  image: "/hunter-x-hunter-anime-poster.jpg",
  crunchyrollUrl: "https://www.crunchyroll.com/series/GY3VKX1MR/hunter-x-hunter",
}

const topAnime = [
  {
    rank: 1,
    title: "Naruto",
    description:
      "Follow Naruto Uzumaki, a young ninja who seeks recognition from his peers and dreams of becoming the Hokage, the leader of his village.",
    image: "/naruto-anime-poster.jpg",
    crunchyrollUrl: "https://www.crunchyroll.com/series/GY9PJ5KWR/naruto",
  },
  {
    rank: 2,
    title: "One Piece",
    description:
      "Monkey D. Luffy sets off on an adventure with his pirate crew in hopes of finding the greatest treasure ever, known as the 'One Piece'.",
    image: "/one-piece-anime-poster.png",
    crunchyrollUrl: "https://www.crunchyroll.com/series/GRMG8ZQZR/one-piece",
  },
  {
    rank: 3,
    title: "Vinland Saga",
    description:
      "A young Viking warrior's quest for revenge leads him on an epic journey of self-discovery and the true meaning of being a warrior.",
    image: "/vinland-saga-anime-poster.jpg",
    crunchyrollUrl: "https://www.crunchyroll.com/series/GR751KNZY/vinland-saga",
  },
  {
    rank: 4,
    title: "Jujutsu Kaisen",
    description:
      "A high school student joins a secret organization of Jujutsu Sorcerers to kill a powerful Curse named Ryomen Sukuna.",
    image: "/jujutsu-kaisen-poster.png",
    crunchyrollUrl: "https://www.crunchyroll.com/series/GRDV0019R/jujutsu-kaisen",
  },
  {
    rank: 5,
    title: "Solo Leveling",
    description:
      "In a world where hunters battle monsters, the weakest hunter Sung Jinwoo gains the power to level up infinitely.",
    image: "/solo-leveling-anime-poster.jpg",
    crunchyrollUrl: "https://www.crunchyroll.com/series/GDKHZEJ0K/solo-leveling",
  },
  {
    rank: 6,
    title: "Fullmetal Alchemist: Brotherhood",
    description:
      "Two brothers use alchemy in their quest to find the Philosopher's Stone to restore their bodies after a failed attempt to bring their mother back to life.",
    image: "/fma-brotherhood-poster.png",
    crunchyrollUrl: "https://www.crunchyroll.com/series/GRGGPG93R/fullmetal-alchemist-brotherhood",
  },
  {
    rank: 7,
    title: "Death Note",
    description:
      "A high school student discovers a supernatural notebook that allows him to kill anyone by writing their name in it.",
    image: "/death-note-poster.png",
    crunchyrollUrl: "https://www.crunchyroll.com/series/G6QWD3EE6/death-note",
  },
  {
    rank: 8,
    title: "Attack on Titan",
    description:
      "Humanity fights for survival against giant humanoid Titans that have brought civilization to the brink of extinction.",
    image: "/attack-on-titan-poster.png",
    crunchyrollUrl: "https://www.crunchyroll.com/series/GR751KNZY/attack-on-titan",
  },
  {
    rank: 9,
    title: "My Hero Academia",
    description:
      "In a world where most people have superpowers, a powerless boy enrolls in a prestigious hero academy to become a superhero.",
    image: "/my-hero-academia-inspired-poster.png",
    crunchyrollUrl: "https://www.crunchyroll.com/series/G6NQ5DWZ6/my-hero-academia",
  },
  {
    rank: 10,
    title: "Demon Slayer",
    description:
      "A young boy becomes a demon slayer to avenge his family and cure his sister who has been turned into a demon.",
    image: "/demon-slayer-anime-poster.png",
    crunchyrollUrl: "https://www.crunchyroll.com/series/GY5P48XEY/demon-slayer-kimetsu-no-yaiba",
  },
]

          
export default function AnimePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Header */}
        <header className="text-center mb-16">
          <h1 className="text-5xl font-bold text-foreground mb-4 text-balance">My Anime Collection</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            A curated showcase of my favorite anime series, from epic adventures to mind-bending thrillers
          </p>
        </header>

        {/* Currently Watching */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <Play className="h-6 w-6 text-primary" />
            <h2 className="text-3xl font-bold text-foreground">Currently Watching</h2>
          </div>

          <Card className="bg-card border-border overflow-hidden">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative aspect-[3/4] md:aspect-auto">
                  <img
                    src={currentlyWatching.image || "/placeholder.svg"}
                    alt={currentlyWatching.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <Badge className="w-fit mb-4 bg-primary text-primary-foreground">Currently Watching</Badge>
                  <h3 className="text-3xl font-bold text-card-foreground mb-4">{currentlyWatching.title}</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed mb-6">{currentlyWatching.description}</p>
                  <Button asChild className="w-fit">
                    <a
                      href={currentlyWatching.crunchyrollUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      Watch on Crunchyroll
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Top 10 Anime */}
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-8">Top 10 Favorite Anime</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {topAnime.map((anime) => (
              <Card
                key={anime.rank}
                className="bg-card border-border overflow-hidden hover:border-primary/50 transition-colors group"
              >
                <CardContent className="p-0">
                  <div className="relative">
                    <img
                      src={anime.image || "/placeholder.svg"}
                      alt={anime.title}
                      className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground font-bold">
                      #{anime.rank}
                    </Badge>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-card-foreground mb-3 text-balance">{anime.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 text-pretty">
                      {anime.description}
                    </p>
                    <Button asChild size="sm" variant="outline" className="w-full bg-transparent">
                      <a
                        href={anime.crunchyrollUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2"
                      >
                        Watch on Crunchyroll
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-20 text-center">
          <p className="text-muted-foreground">Built with passion for anime • Powered by Crunchyroll</p>
          <Chatbot/>
        </footer>
      </div>
    </div>
  )
}
