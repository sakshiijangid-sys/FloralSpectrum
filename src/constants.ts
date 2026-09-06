export interface Flower {
  name: string;
  description: string;
  image: string;
  funFact: string;
}

export interface ColorSection {
  id: string;
  name: string;
  color: string;
  bgLight: string;
  textColor: string;
  gradient: string;
  flowers: Flower[];
}

export const FLOWER_SECTIONS: ColorSection[] = [
  {
    id: "pink",
    name: "Pink",
    color: "#AD1457",
    bgLight: "#FFF0F5",
    textColor: "text-pink-900",
    gradient: "from-pink-50 to-pink-200",
    flowers: [
      { name: "Cherry Blossom", description: "Transient beauty of spring in Japan.", image: "https://images.pexels.com/photos/29406007/pexels-photo-29406007.png", funFact: "They're Japan's national flower and symbol of renewal." },
      { name: "Pink Rose", description: "Symbols of grace, elegance, and sweetness.", image: "https://images.pexels.com/photos/37005687/pexels-photo-37005687.jpeg", funFact: "Pink roses were the first color roses to be cultivated." },
      { name: "Peony", description: "Known as the king of flowers in China.", image: "https://images.pexels.com/photos/16961976/pexels-photo-16961976.jpeg", funFact: "Peony plants can live for up to 100 years!" },
      { name: "Pink Tulip", description: "Represents caring, attachment, and good wishes.", image: "https://images.pexels.com/photos/16047101/pexels-photo-16047101.jpeg", funFact: "Tulip bulbs were once more valuable than gold." },
      { name: "Lotus", description: "Symbol of purity and spiritual awakening.", image: "https://images.pexels.com/photos/17544951/pexels-photo-17544951.jpeg", funFact: "Lotus seeds can remain viable for over 1,000 years." },
      { name: "Dahlia", description: "Symbolizes inner strength and creativity.", image: "https://images.pexels.com/photos/5542612/pexels-photo-5542612.jpeg", funFact: "Dahlias are octoploids, having 8 sets of chromosomes." },
      { name: "Carnation", description: "Expresses gratitude and a mother's love.", image: "https://images.pexels.com/photos/39049175/pexels-photo-39049175.jpeg", funFact: "In some cultures, they signify deep respect." },
      { name: "Azalea", description: "Frequently associated with elegance and wealth.", image: "https://images.pexels.com/photos/16728028/pexels-photo-16728028.jpeg", funFact: "Azaleas are known as 'Think of Home' bush in China." },
      { name: "Camellia", description: "Symbols of desire, passion, and refinement.", image: "https://images.pexels.com/photos/11553624/pexels-photo-11553624.jpeg", funFact: "Their leaves are used to make tea." },
      { name: "Sweet Pea", description: "Famed for its intensely sweet fragrance.", image: "https://images.pexels.com/photos/27595101/pexels-photo-27595101.jpeg", funFact: "Used by Mendel for genetic research." },
      { name: "Bleeding Heart", description: "Quirky shape reflecting deep emotions.", image: "https://images.pexels.com/photos/11894075/pexels-photo-11894075.jpeg", funFact: "They belong to the poppy family." },
      { name: "Snapdragon (Pink)", description: "Brave flowers that resemble a dragon's face.", image: "https://images.pexels.com/photos/7247016/pexels-photo-7247016.jpeg", funFact: "The seed pods look like tiny skulls when they dry!" },
      { name: "Geranium", description: "Representing happiness and positive emotions.", image: "https://images.pexels.com/photos/32158082/pexels-photo-32158082.jpeg", funFact: "They can help repel mosquitoes." },
      { name: "Hollyhock", description: "Tall, stately flowers often found in cottages.", image: "https://images.pexels.com/photos/36384469/pexels-photo-36384469.jpeg", funFact: "Used in ancient times to treat respiratory issues." },
      { name: "Zinnia", description: "Bold blossoms that symbolize daily remembrance.", image: "https://images.pexels.com/photos/37960811/pexels-photo-37960811.jpeg", funFact: "Zinnias were the first flowers grown in space!" }
    ]
  },
  {
    id: "red",
    name: "Red",
    color: "#B71C1C",
    bgLight: "#FFF5F5",
    textColor: "text-red-900",
    gradient: "from-red-50 to-red-200",
    flowers: [
      { name: "Red Rose", description: "The ultimate symbol of love and passion.", image: "https://images.pexels.com/photos/36756577/pexels-photo-36756577.jpeg", funFact: "Red roses are the most popular valentine flower." },
      { name: "Poppy", description: "Symbols of remembrance and consolation.", image: "https://images.pexels.com/photos/32494149/pexels-photo-32494149.jpeg", funFact: "Their seeds are used in baking and medicine." },
      { name: "Hibiscus", description: "Represents delicate beauty and femininity.", image: "https://images.pexels.com/photos/5912841/pexels-photo-5912841.jpeg", funFact: "The tea is high in Vitamin C." },
      { name: "Ranunculus", description: "Reflects charm and attractiveness.", image: "https://images.pexels.com/photos/287706/pexels-photo-287706.jpeg", funFact: "Their layers can look like crepe paper." },
      { name: "Red Tulip", description: "A declaration of true and deep love.", image: "https://images.pexels.com/photos/16047098/pexels-photo-16047098.jpeg", funFact: "Tulips are actually edible!" },
      { name: "Amaryllis", description: "Symbolizes pride and radiant beauty.", image: "https://images.pexels.com/photos/1038011/pexels-photo-1038011.jpeg", funFact: "The word comes from Greek for 'to sparkle'." },
      { name: "Canna Lily", description: "Tropical blooms of vibrant energy.", image: "https://images.pexels.com/photos/33337183/pexels-photo-33337183.jpeg", funFact: "They are closely related to ginger and bananas." },
      { name: "Gerbera (Red)", description: "Cheers up any environment with its boldness.", image: "https://images.pexels.com/photos/5975455/pexels-photo-5975455.jpeg", funFact: "They are the fifth most popular cut flower." },
      { name: "Poinsettia", description: "Traditionally associated with Christmas joy.", image: "https://images.pexels.com/photos/37347688/pexels-photo-37347688.jpeg", funFact: "The 'petals' are actually colored leaves (bracts)." },
      { name: "Salvia (Red)", description: "Known for attracting hummingbirds and bees.", image: "https://images.pexels.com/photos/452640/pexels-photo-452640.jpeg", funFact: "There are nearly 1,000 species of Salvia." },
      { name: "Anemone (Red)", description: "Often called the 'windflower'.", image: "https://images.pexels.com/photos/37847583/pexels-photo-37847583.jpeg", funFact: "The name means 'Daughter of the Wind' in Greek." },
      { name: "Anthurium", description: "Heart-shaped blooms of exotic beauty.", image: "https://images.pexels.com/photos/30396852/pexels-photo-30396852.jpeg", funFact: "Also known as the 'flamingo flower'." },
      { name: "Begonia", description: "Classic garden favorites with lush petals.", image: "https://images.pexels.com/photos/36575459/pexels-photo-36575459.jpeg", funFact: "They can grow in both sun and shade." },
      { name: "Celosia", description: "Unique flame-like or coral-like shapes.", image: "https://images.pexels.com/photos/33866376/pexels-photo-33866376.jpeg", funFact: "The name means 'burning' in Greek." },
      { name: "Scarlet Sage", description: "Tall spikes of intense red color.", image: "https://images.pexels.com/photos/14408316/pexels-photo-14408316.jpeg", funFact: "Provides nectar for many pollinators." }
    ]
  },
  {
    id: "orange",
    name: "Orange",
    color: "#BF360C",
    bgLight: "#FFF9F2",
    textColor: "text-orange-900",
    gradient: "from-orange-50 to-orange-200",
    flowers: [
      { name: "Marigold", description: "Brings energy and warmth to autumn days.", image: "https://images.pexels.com/photos/18181320/pexels-photo-18181320.jpeg", funFact: "Marigolds are known as 'the herb of the sun'." },
      { name: "Tiger Lily", description: "Represents wealth, pride, and prosperity.", image: "https://images.pexels.com/photos/32972292/pexels-photo-32972292.jpeg", funFact: "The black spots on petals resemble tiger patterns." },
      { name: "Nasturtium", description: "Edible flowers with a peppery kick.", image: "https://images.pexels.com/photos/29297657/pexels-photo-29297657.jpeg", funFact: "The name means 'nose-twister' in Latin." },
      { name: "Bird of Paradise", description: "Iconic shape of freedom and excellence.", image: "https://images.pexels.com/photos/9269175/pexels-photo-9269175.jpeg", funFact: "It's also known as the Crane Flower." },
      { name: "California Poppy", description: "Golden state's gift of wild beauty.", image: "https://images.pexels.com/photos/9544040/pexels-photo-9544040.jpeg", funFact: "Closing its petals when it rains." },
      { name: "Calendula", description: "Known for its healing and soothing properties.", image: "https://images.pexels.com/photos/35694043/pexels-photo-35694043.jpeg", funFact: "Used in cooking as a saffron substitute." },
      { name: "Lantana", description: "Clusters of vibrant, sun-soaked energy.", image: "https://images.pexels.com/photos/25014421/pexels-photo-25014421.jpeg", funFact: "The flowers change color as they age." },
      { name: "Orange Tulip", description: "Symbols of enthusiasm and desire.", image: "https://images.pexels.com/photos/28515852/pexels-photo-28515852.jpeg", funFact: "They represent energy and happiness." },
      { name: "Strelitzia", description: "Bold architectural presence in any space.", image: "https://images.pexels.com/photos/37976472/pexels-photo-37976472.jpeg", funFact: "Pollinated by sunbirds." },
      { name: "Zinnia (Orange)", description: "Captures the glow of a setting sun.", image: "https://images.pexels.com/photos/29068422/pexels-photo-29068422.jpeg", funFact: "Very attractive to butterflies." },
      { name: "Orange Gerbera", description: "A burst of cheer for any occasion.", image: "https://images.pexels.com/photos/34196342/pexels-photo-34196342.jpeg", funFact: "Signifier of warmth and creativity." },
      { name: "Crossandra", description: "Commonly known as the Firecracker flower.", image: "https://images.pexels.com/photos/37365725/pexels-photo-37365725.jpeg", funFact: "Native to Southern India and Sri Lanka." },
      { name: "Mexican Sunflower", description: "Huge blooms that thrive in high heat.", image: "https://images.pexels.com/photos/33980659/pexels-photo-33980659.jpeg", funFact: "They grow as tall as 8 feet in a season." },
      { name: "Butterfly Weed", description: "Essential resource for monarch butterflies.", image: "https://images.pexels.com/photos/31026885/pexels-photo-31026885.jpeg", funFact: "A tough perennial that loves the sun." },
      { name: "Cape Honeysuckle", description: "Climbing beauty with trumpet-shaped blooms.", image: "https://images.pexels.com/photos/8355582/pexels-photo-8355582.jpeg", funFact: "Often used to attract sunbirds." }
    ]
  },
  {
    id: "yellow",
    name: "Yellow",
    color: "#CA8A04",
    bgLight: "#FEFCE8",
    textColor: "text-yellow-900",
    gradient: "from-yellow-50 to-yellow-200",
    flowers: [
      { name: "Sunflower", description: "Follows the sun with loyalty and joy.", image: "https://images.pexels.com/photos/12482754/pexels-photo-12482754.jpeg", funFact: "Sunflowers can reach up to 14 feet tall!" },
      { name: "Daffodil", description: "Harbinger of spring and new beginnings.", image: "https://images.pexels.com/photos/31377576/pexels-photo-31377576.jpeg", funFact: "Squirrels won't eat them due to toxic crystals." },
      { name: "Buttercup", description: "Reflects humidity and youthful happiness.", image: "https://images.pexels.com/photos/31198638/pexels-photo-31198638.jpeg", funFact: "The petals have a mirror-like finish." },
      { name: "Forsythia", description: "Bright yellow bells on early spring branches.", image: "https://images.pexels.com/photos/7141156/pexels-photo-7141156.jpeg", funFact: "Introduced to the West by William Forsyth." },
      { name: "Yellow Rose", description: "Symbols of friendship and delight.", image: "https://images.pexels.com/photos/39122943/pexels-photo-39122943.jpeg", funFact: "In the Victorian era, it meant jealousy." },
      { name: "Acacia", description: "Elegant clusters of fluffy yellow joy.", image: "https://images.pexels.com/photos/20274886/pexels-photo-20274886.jpeg", funFact: "Known for the intense, honey-like scent." },
      { name: "Coreopsis", description: "Reliable sunshine for any garden spot.", image: "https://images.pexels.com/photos/29855069/pexels-photo-29855069.jpeg", funFact: "Commonly known as Tickseed." },
      { name: "Yellow Hibiscus", description: "Island beauty capturing golden light.", image: "https://images.pexels.com/photos/34489770/pexels-photo-34489770.jpeg", funFact: "State flower of Hawaii." },
      { name: "Primrose", description: "The symbol of spring and eternal life.", image: "https://images.pexels.com/photos/7141241/pexels-photo-7141241.jpeg", funFact: "The name means 'first rose' in Latin." },
      { name: "Goldenrod", description: "Sturdy symbols of encouragement and wealth.", image: "https://images.pexels.com/photos/29234694/pexels-photo-29234694.jpeg", funFact: "Not actually the cause of hay fever!" },
      { name: "Yellow Tulip", description: "Used to mean 'hopeless love', now cheer.", image: "https://images.pexels.com/photos/37190473/pexels-photo-37190473.jpeg", funFact: "17th-century 'Tulip Mania' was a massive bubble." },
      { name: "Black-eyed Susan", description: "Resilient blossoms of the prairies.", image: "https://images.pexels.com/photos/13609999/pexels-photo-13609999.jpeg", funFact: "The center is actualy a cluster of tiny flowers." },
      { name: "Caltha Palustris", description: "Bright yellow blooms of the wetlands.", image: "https://images.pexels.com/photos/7703720/pexels-photo-7703720.jpeg", funFact: "The flowers contain nectar for early insects." },
      { name: "Mimosa", description: "Soft, fluffy puffs of sunny warmth.", image: "https://images.pexels.com/photos/7232679/pexels-photo-7232679.jpeg", funFact: "The leaves are often sensitive to touch." },
      { name: "Yellow Iris", description: "Elegant flags of the water's edge.", image: "https://images.pexels.com/photos/31949973/pexels-photo-31949973.jpeg", funFact: "Used historically as a decorative motif." }
    ]
  },
  {
    id: "green",
    name: "Green",
    color: "#1B5E20",
    bgLight: "#F5FFF5",
    textColor: "text-green-900",
    gradient: "from-green-50 to-green-200",
    flowers: [
      { name: "Bells of Ireland", description: "Luck and longevity in green spires.", image: "https://images.pexels.com/photos/17209011/pexels-photo-17209011.jpeg", funFact: "They aren't actually from Ireland!" },
      { name: "Green Rose", description: "Nature's rare symbol of abundance.", image: "https://images.pexels.com/photos/13348806/pexels-photo-13348806.png", funFact: "Green roses have been around since 1743." },
      { name: "Lady's Mantle", description: "Frothy chartreuse blooms on soft leaves.", image: "https://images.pexels.com/photos/38948339/pexels-photo-38948339.jpeg", funFact: "Alchemists used dew from the leaves." },
      { name: "Envy Zinnia", description: "Cool lime-green petals for modern gardens.", image: "https://images.pexels.com/photos/33487248/pexels-photo-33487248.jpeg", funFact: "A unique color in the Zinnia family." },
      { name: "Green Chrysanthemum", description: "Symbols of rejuvenation and long life.", image: "https://images.pexels.com/photos/4467150/pexels-photo-4467150.jpeg", funFact: "Often used in refreshing herbal teas." },
      { name: "Green Hydrangea", description: "Captures the magic of a summer garden.", image: "https://images.pexels.com/photos/34991909/pexels-photo-34991909.jpeg", funFact: "The color can change based on soil acidity." },
      { name: "Green Hellebore", description: "Subtle beauty of the late winter garden.", image: "https://images.pexels.com/photos/17858782/pexels-photo-17858782.jpeg", funFact: "Also known as the 'lenten rose'." },
      { name: "Euphorbia", description: "Striking architectural forms in lime green.", image: "https://images.pexels.com/photos/1793455/pexels-photo-1793455.jpeg", funFact: "The milky sap can be a skin irritant." },
      { name: "Green Orchid", description: "Fresh, modern, and deeply refreshing.", image: "https://images.pexels.com/photos/36539086/pexels-photo-36539086.jpeg", funFact: "Symbolizes health, nature, and longevity." },
      { name: "Gladiolus (Green)", description: "Tall stalks of emerald elegance.", image: "https://images.pexels.com/photos/1037976/pexels-photo-1037976.jpeg", funFact: "Named after the Latin 'gladius', meaning sword." },
      { name: "Jack-in-the-Pulpit", description: "Unique woodland beauty in forest green.", image: "https://images.pexels.com/photos/32281692/pexels-photo-32281692.jpeg", funFact: "Native American tribes used the roots as food." },
      { name: "Nicotiana", description: "Fragrant star-shaped blooms of lime green.", image: "https://images.pexels.com/photos/36733619/pexels-photo-36733619.jpeg", funFact: "Also known as flowering tobacco." },
      { name: "Green Calla Lily", description: "Sleek and sophisticated architectural beauty.", image: "https://images.pexels.com/photos/14934342/pexels-photo-14934342.jpeg", funFact: "Highly prized for minimalist floral designs." },
      { name: "Viridiflora Tulip", description: "Distinctive green streaks on vibrant petals.", image: "https://images.pexels.com/photos/8008906/pexels-photo-8008906.jpeg", funFact: "The longest-lasting tulips in the garden." },
      { name: "Green Amaranth", description: "Cascading tassels of interesting texture.", image: "https://images.pexels.com/photos/17941501/pexels-photo-17941501.jpeg", funFact: "Symbolizes immortality in some cultures." }
    ]
  },
  {
    id: "skyblue",
    name: "Sky Blue",
    color: "#01579B",
    bgLight: "#F5FBFF",
    textColor: "text-sky-900",
    gradient: "from-sky-50 to-sky-200",
    flowers: [
      { name: "Forget-me-not", description: "True blue symbols of faithful love.", image: "https://images.pexels.com/photos/7717826/pexels-photo-7717826.jpeg", funFact: "They were a symbol of luck for the King of England." },
      { name: "Baby Blue Eyes", description: "Charming wild blooms of the coast.", image: "https://images.pexels.com/photos/14159605/pexels-photo-14159605.jpeg", funFact: "They create stunning blue fields in early spring." },
      { name: "Bluebell", description: "Magical woodland carpets of spring sky.", image: "https://images.pexels.com/photos/1903347/pexels-photo-1903347.jpeg", funFact: "Folklore says they are used by fairies for summoning." },
      { name: "Himalayan Blue Poppy", description: "Rare and stunning azure of the mountains.", image: "https://images.pexels.com/photos/27221233/pexels-photo-27221233.jpeg", funFact: "Notoriously difficult to grow in gardens." },
      { name: "Sky Blue Hydrangea", description: "Classic summer clouds of sky blue.", image: "https://images.pexels.com/photos/33094113/pexels-photo-33094113.jpeg", funFact: "Soil aluminum levels control the blue intensity." },
      { name: "Sky Blue Morning Glory", description: "Vibrant azure blooms for the early sun.", image: "https://images.pexels.com/photos/12366673/pexels-photo-12366673.jpeg", funFact: "Flowers typically last for only one day." },
      { name: "Sky Blue Periwinkle", description: "Charming groundcover with star-like blooms.", image: "https://images.pexels.com/photos/21880006/pexels-photo-21880006.jpeg", funFact: "Also known as the 'flower of death' in Italy." },
      { name: "Blue Flax", description: "Wild blue flowers of the prairies.", image: "https://images.pexels.com/photos/15785986/pexels-photo-15785986.jpeg", funFact: "Source of high-strength linen fibers." },
      { name: "Leadwort", description: "Vibrant cobalt blue in the late season.", image: "https://images.pexels.com/photos/12140232/pexels-photo-12140232.jpeg", funFact: "The leaves turn brilliant red in autumn." },
      { name: "Blue Star", description: "Perennial stars that glow at dusk.", image: "https://images.pexels.com/photos/36800304/pexels-photo-36800304.jpeg", funFact: "Known for its beautiful golden autumn foliage." },
      { name: "Sky Blue Cornflower", description: "The buttonhole flower of classic style.", image: "https://images.pexels.com/photos/13028833/pexels-photo-13028833.jpeg", funFact: "It was the favorite flower of King William I." },
      { name: "Sky Blue Gentian", description: "Known for the deepest blues in nature.", image: "https://images.pexels.com/photos/6002864/pexels-photo-6002864.jpeg", funFact: "Used as a bittering agent in tonics." },
      { name: "Love-in-a-mist", description: "Unique blooms surrounded by airy foliage.", image: "https://images.pexels.com/photos/32202346/pexels-photo-32202346.jpeg", funFact: "The seed pods are used as decorative accents." },
      { name: "Scilla", description: "Dainty blue bells of the early spring.", image: "https://images.pexels.com/photos/35050/bluebell-flowers-scilla-spring.jpg", funFact: "Often spreads to form beautiful blue carpets." },
      { name: "Tweedia", description: "Rare star-shaped blooms of pure sky blue.", image: "https://images.pexels.com/photos/38135024/pexels-photo-38135024.jpeg", funFact: "Native to South America." }
    ]
  },
  {
    id: "blue",
    name: "Blue",
    color: "#0D47A1",
    bgLight: "#F5F5FF",
    textColor: "text-blue-900",
    gradient: "from-blue-50 to-blue-200",
    flowers: [
      { name: "Blue Iris", description: "Symbols of wisdom and royal beauty.", image: "https://images.pexels.com/photos/34630705/pexels-photo-34630705.jpeg", funFact: "The inspiration for the fleur-de-lis symbol." },
      { name: "Delphinium", description: "Regal towers of true summer blue.", image: "https://images.pexels.com/photos/12764235/pexels-photo-12764235.jpeg", funFact: "The name means 'dolphin' due to the flower's shape." },
      { name: "Blue Thistle", description: "Architectural texture in deep indigo.", image: "https://images.pexels.com/photos/618376/pexels-photo-618376.png", funFact: "It's a symbol of Scottish pride and resilience." },
      { name: "Lupine", description: "Wild spires of North American beauty.", image: "https://images.pexels.com/photos/5999054/pexels-photo-5999054.jpeg", funFact: "They fix nitrogen in the soil, helping other plants." },
      { name: "Balloon Flower", description: "Puffy buds that pop into blue stars.", image: "https://images.pexels.com/photos/36775913/pexels-photo-36775913.jpeg", funFact: "The roots are often used in traditional medicine." },
      { name: "Agapanthus", description: "The lily of the Nile in azure shades.", image: "https://images.pexels.com/photos/36107733/pexels-photo-36107733.jpeg", funFact: "The name means 'Love Flower' in Greek." },
      { name: "Lobelia", description: "Trailing ribbons of electric blue joy.", image: "https://images.pexels.com/photos/8243956/pexels-photo-8243956.jpeg", funFact: "Essential for vibrant garden containers." },
      { name: "Blue Ginger", description: "Tropical blooms of unique structure.", image: "https://images.pexels.com/photos/9217074/pexels-photo-9217074.jpeg", funFact: "Not actually a true ginger, but looks like one." },
      { name: "Salvia (Blue)", description: "Vibrant spires that attract pollinators.", image: "https://images.pexels.com/photos/37815376/pexels-photo-37815376.jpeg", funFact: "Popular for their long-lasting summer color." },
      { name: "Monkshood", description: "Stunning but poisonous hooded blooms.", image: "https://images.pexels.com/photos/15547529/pexels-photo-15547529.jpeg", funFact: "Also known as 'wolfsbane' in folklore." },
      { name: "Sea Holly", description: "Steely blue bracts with a metallic sheen.", image: "https://images.pexels.com/photos/36077185/pexels-photo-36077185.jpeg", funFact: "Thrives in sandy, coastal environments." },
      { name: "Blue Anemone", description: "Delicate petals with a striking center.", image: "https://images.pexels.com/photos/35341675/pexels-photo-35341675.jpeg", funFact: "Often one of the earliest spring bloomers." },
      { name: "Browallia", description: "Charming blue flowers for shady spots.", image: "https://images.pexels.com/photos/27773177/pexels-photo-27773177.jpeg", funFact: "Also known as the 'amethyst flower'." },
      { name: "Bachelor's Button", description: "Vibrant cornflower blooms cherished for rich blue pigment.", image: "https://images.pexels.com/photos/4055753/pexels-photo-4055753.jpeg", funFact: "Historically worn by young suitors in love to signal their romantic devotion." },
      { name: "Blue Lace Flower", description: "Dainty umbels of lavender-blue with delicate lacy petals.", image: "https://images.pexels.com/photos/20138924/pexels-photo-20138924.jpeg", funFact: "Native to Western Australia, prized for fine botanical arrangements." }
    ]
  },
  {
    id: "purple",
    name: "Purple",
    color: "#800080",
    bgLight: "#FAF5FF",
    textColor: "text-purple-900",
    gradient: "from-purple-50 to-purple-200",
    flowers: [
      { name: "Lavender", description: "Fragrant symbol of calmness and purity.", image: "https://images.pexels.com/photos/128883/lavender-flowers-purple-flowers-blue-flowers-128883.jpeg", funFact: "Used anciently for mummification and bathing." },
      { name: "Lilac", description: "Represents early love and youthful joy.", image: "https://images.pexels.com/photos/37685266/pexels-photo-37685266.jpeg", funFact: "The fragrance is most intense at midday." },
      { name: "Wisteria", description: "Cascading purple dreams of old gardens.", image: "https://images.pexels.com/photos/16974778/pexels-photo-16974778.jpeg", funFact: "Vines can grow up to 60 feet long." },
      { name: "Purple Rose", description: "Enchantment and love at first sight.", image: "https://images.pexels.com/photos/32494151/pexels-photo-32494151.jpeg", funFact: "Highly symbolic in witchcraft and mystery." },
      { name: "Foxglove", description: "Spikes of purple bells for woodland shade.", image: "https://images.pexels.com/photos/13515091/pexels-photo-13515091.jpeg", funFact: "Source of the heart medication 'Digitalis'." },
      { name: "Petunia", description: "Colorful favorites that bloom all summer.", image: "https://images.pexels.com/photos/37098564/pexels-photo-37098564.jpeg", funFact: "Closely related to tomatoes and chili peppers." },
      { name: "Verbena", description: "Clusters of small, vibrant purple stars.", image: "https://images.pexels.com/photos/18119066/pexels-photo-18119066.jpeg", funFact: "Symbols of healing and protection." },
      { name: "Crocus", description: "Early spring gems that brave the snow.", image: "https://images.pexels.com/photos/35688066/pexels-photo-35688066.jpeg", funFact: "The source of the expensive spice saffron." },
      { name: "Allium", description: "Dramatic globe-shaped blooms on tall stems.", image: "https://images.pexels.com/photos/27537466/pexels-photo-27537466.jpeg", funFact: "They belong to the onion family." },
      { name: "Clematis", description: "The 'Queen of Climbers' with lush petals.", image: "https://images.pexels.com/photos/37493338/pexels-photo-37493338.jpeg", funFact: "Can bloom from early spring to late autumn." },
      { name: "Purple Coneflower", description: "Resilient blooms with healing properties.", image: "https://images.pexels.com/photos/23952733/pexels-photo-23952733.jpeg", funFact: "Used in traditional medicine to boost immunity." },
      { name: "Lisianthus", description: "Elegant, rose-like blooms on slender stems.", image: "https://images.pexels.com/photos/36592724/pexels-photo-36592724.jpeg", funFact: "Also known as the 'Texas bluebell'." },
      { name: "Purple Orchid", description: "Exotic beauty representing authority.", image: "https://images.pexels.com/photos/16872914/pexels-photo-16872914.jpeg", funFact: "Symbolizes respect, admiration, and dignity." },
      { name: "Heliotrope", description: "Fragrant clusters that smell like vanilla.", image: "https://images.pexels.com/photos/775610/pexels-photo-775610.jpeg", funFact: "The name means 'sun-turner' in Greek." },
      { name: "Campanula", description: "Charming bell-shaped blooms of the fields.", image: "https://images.pexels.com/photos/6027962/pexels-photo-6027962.jpeg", funFact: "Also known as the 'harebell' or 'bluebell'." }
    ]
  },
  {
    id: "white",
    name: "White",
    color: "#FFFFFF",
    bgLight: "#FDFDFD",
    textColor: "text-slate-900",
    gradient: "from-slate-50 to-slate-100",
    flowers: [
      { name: "White Rose", description: "Representing purity, innocence, and youthfulness.", image: "https://images.pexels.com/photos/12200814/pexels-photo-12200814.jpeg", funFact: "Used by the House of York during the War of the Roses." },
      { name: "Jasmine", description: "Fragrant blooms representing love and sensuality.", image: "https://images.pexels.com/photos/31317089/pexels-photo-31317089.jpeg", funFact: "The scent is most powerful during a full moon." },
      { name: "Snowdrop", description: "The herald of spring, signifying hope.", image: "https://images.pexels.com/photos/20687041/pexels-photo-20687041.jpeg", funFact: "The first flower of the year to emerge." },
      { name: "Daisy", description: "Representing innocence and true love.", image: "https://images.pexels.com/photos/31686081/pexels-photo-31686081.jpeg", funFact: "Double flowers with many petals." },
      { name: "Lily of the Valley", description: "Symbol of humility and rebirth.", image: "https://images.pexels.com/photos/12138026/pexels-photo-12138026.jpeg", funFact: "The flower represents the tears of the Virgin Mary." },
      { name: "Gardenia", description: "Symbols of secret love and purity.", image: "https://images.pexels.com/photos/24200645/pexels-photo-24200645.jpeg", funFact: "The national flower of Pakistan." },
      { name: "White Orchid", description: "Reflects elegance, beauty, and strength.", image: "https://images.pexels.com/photos/8856060/pexels-photo-8856060.jpeg", funFact: "Once extremely rare and only for royalty." },
      { name: "Magnolia", description: "Symbols of nobility and love for nature.", image: "https://images.pexels.com/photos/36757406/pexels-photo-36757406.jpeg", funFact: "Fossils date back over 95 million years." },
      { name: "White Tulip", description: "Symbols of forgiveness and worthiness.", image: "https://images.pexels.com/photos/32087578/pexels-photo-32087578.jpeg", funFact: "Used to show a deep respect for someone." },
      { name: "White Calla Lily", description: "Exuberant elegance often associated with weddings.", image: "https://images.pexels.com/photos/23879047/pexels-photo-23879047.jpeg", funFact: "They aren't actual lilies, but Arums." },
      { name: "Peace Lily", description: "Sympathy, solitude, and purity.", image: "https://images.pexels.com/photos/37821366/pexels-photo-37821366.jpeg", funFact: "Known for its air-purifying qualities." },
      { name: "Moonflower", description: "Large, white blooms that open at night.", image: "https://images.pexels.com/photos/12550050/pexels-photo-12550050.jpeg", funFact: "The flowers appear to glow in the moonlight." },
      { name: "Stephanotis", description: "Fragrant wax flowers used in bridal bouquets.", image: "https://images.pexels.com/photos/7484099/pexels-photo-7484099.jpeg", funFact: "Also known as 'Madagascar jasmine'." },
      { name: "Tuberose", description: "Intensely fragrant spikes of white flowers.", image: "https://images.pexels.com/photos/4609807/pexels-photo-4609807.jpeg", funFact: "Used anciently in perfumery and ceremonies." },
      { name: "Baby's Breath", description: "Delicate clouds of tiny white stars.", image: "https://images.pexels.com/photos/18758693/pexels-photo-18758693.jpeg", funFact: "Symbolizes everlasting love and purity." }
    ]
  },
  {
    id: "black",
    name: "Black",
    color: "#1A1A1A",
    bgLight: "#F2F2F2",
    textColor: "text-slate-950",
    gradient: "from-slate-100 to-slate-200",
    flowers: [
      { name: "Queen of Night Tulip", description: "Deepest purple-black for dramatic elegance.", image: "https://images.pexels.com/photos/25484788/pexels-photo-25484788.jpeg", funFact: "The result of centuries of selective breeding." },
      { name: "Black Velvet Petunia", description: "Darkest velvety petals in the garden.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgpnBku0JV3lAaiiY8VNMasnxQzKqdx7TB0yt9WAaUsypWvSG1s-NH_Yc&s=10", funFact: "Actually a super-saturated deep purple." },
      { name: "Chocolate Cosmos", description: "Deep maroon-black with a cocoa scent.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcJI7JooRZFWtKWAch9NjZ5Yx4E14kiyNXS9z6FZCO8g_xJ-qNfY10ou8&s=10", funFact: "The juice was used to make dye in Mexico." },
      { name: "Black Baccara Rose", description: "Hybrid tea rose with an almost black hue.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBBIWmHfU0uSV_-SCkR6YzRyePojK0eKKHof5DKP0y7A&s", funFact: "The petals look like actual black velvet." },
      { name: "Black Calla Lily", description: "Sleek and sophisticated architectural beauty.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-Y8PPJFexDi05gkX1zULOe95s_XRMXy1tNByv5KlAf-ekC-Cktr6WwpHa&s=10", funFact: "A favorite for minimal, modern decor." },
      { name: "Black Mamba Petunia", description: "Incredible midnight hue with a velvety texture.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQH57m5YAisUqW5pO9rozivYitFqxWMEaBWqdhxZ0H-jw&s=10", funFact: "One of the darkest flowers ever created." },
      { name: "Black Hollyhock", description: "Tall, dramatic charcoal-colored towers.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSd0e_ABw5xRnl-wb2Bs_juuY93jBpcsknQy6rB9vuOylEdR_ivMCO9tj5b&s=10", funFact: "Thomas Jefferson grew these at Monticello." },
      { name: "Black Bat Flower", description: "Unique and eerie bat-shaped blooms.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCcgOuOgsph4duOL-q9BtN-XOwsDZMEpkdR0CK5VvU7KBiTzqMSvfsI1qK&s=10", funFact: "Native to tropical regions of Southeast Asia." },
      { name: "Black Pansy", description: "Charming dark faces for small garden spots.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM9i6hNYbItP4JIhfYjuwANLl2EK_7fXJ568aE738S82EKVmcz1OGKI00&s=10", funFact: "Symbolizes deep thoughts and remembrance." },
      { name: "Black Prince Snapdragon", description: "Deep crimson-black foliage and dark blooms.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2wdnHHWbHbLx9AS9OTUFLUs_oUkW6hBJwF_9_bC4prSvQDZkipSWHBT9d&s=10", funFact: "Known for its contrasting light and dark colors." },
      { name: "Black Widow Cranesbill", description: "Elegant, nodding blooms of deepest maroon.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7mZ-W5iY14wNnm3TzolFX2WZdbn9i9ifZICWoyqQduC1F0tEHZDVzPCXq&s=10", funFact: "The petals reflex backwards dramatically." },
      { name: "Black Jewel Lily", description: "Vibrant maroon-black with a glossy sheen.", image: "https://www.thompson-morgan.com/static-images/master/static-images/top-10-lilies/lily-blackjeweT24361.jpg", funFact: "A true standout in summer gardens." },
      { name: "Black Charm Lily", description: "Saturated dark color on strong stems.", image: "https://mobileimages.lowes.com/productimages/97e70e5d-ea4c-4545-8355-41f70aa38b0b/66032688.jpeg", funFact: "One of the most popular lilies in the black series." },
      { name: "Black Forest Calla Lily", description: "Intense dark color from tip to base.", image: "https://www.hollandbulbfarms.com/Shared/Images/Product/Black-Star-Calla-Lily/77420-black-star-calla-lily-2.jpg", funFact: "Highly sought after for dramatic floral arrangements." },
      { name: "Onyx Odyssey Hellebore", description: "Lush, double-petaled blooms of midnight.", image: "https://cdn.houseplantcentral.com/wp-content/uploads/2022/07/Hellebore-Onyx-Odyssey.jpg", funFact: "An extremely rare and prized winter bloomer." }
    ]
  }
];
