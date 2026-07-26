

/*
Integer id,
        String name,
        double price,
        String imageUrl,
        int volume,
        String brandName
*/

export const perfumeIngredients: Record<string, string[]> = {
  "chanel_i1": ["Violet", "Raspberry", "Peach","Rose Geranium","Musk","Vanilla"],
  "chanel_i2": ["Ylang-Ylang", "Neroli", "Bergamot","Peach","Sandalwood","Vanilla"],
  "chanel_i3": ["Quince", "Jasmine", "Hyacinth","Lemon","White Musk","Amber"],
  "chanel_i4": ["Quince", "Jasmine", "Hyacinth","GrapeFruit","White Musk","Amber"],
  "chanel_i5": ["Quince", "Jasmine", "Rose","GrapeFruit","Vanilla","Amber"],
  "chanel_i6": ["PinkPepper", "Pineapple", "Lemon","Iris","Patchouli","Vanilla"],
  "chanel_i7": ["PinkPepper", "Jasmine", "WhiteMusk","Iris","Patchouli","Vanilla"],
  "chanel_i8": ["Lemon", "Neroli", "Bergamot","Orange","Cedarwood","White Musk"],
  "chanel_i9": ["Ylang-Ylang", "Neroli", "Rose","Jasmine","Vanilla","Amber"],
  "chanel_i10": ["Bergamot", "Sicilian Mandarin Orange", "Lemon","Jasmine","Patchouli","Tonka Bean"],
  "victoria'ssecret_i11": ["Pink Pineapple","Coastal Peony","Radiant Musk","Sandalwood","Amber","Driftwood"],
  "victoria'ssecret_i12": ["Ocean Breeze","Cosatal Peony","Salted Vanilla","Cyclamen","Driftwood","Musk"],
  "victoria'ssecret_i13": ["Shangri-La Peony","Purple Passion Fruit","Jasmine","Vanilla Orchid","Musk","Woody Notes"],
  "victoria'ssecret_i14": ["","White Peony","","Sage","","Velvet Musk"],
  "victoria'ssecret_i15": ["","Lush Cherry","","Red Peony","","Sultry Vanilla"],
  "victoria'ssecret_i16": ["","Sparkling Cassis","","Queen Peony","","Fuchsia Rose"],
  "victoria'ssecret_i17": ["","Sparkling Cassis","","Dahlia Blossom","","Golden Woods"],
  "victoria'ssecret_i18": ["","Pink Freesia","","Red Apple","","Water Lily"],
  "dior_i19": ["Mandarin Orange", "Blood Orange", "Centifolia Rose","Iris","Tonka Bean","Sandalwood"],
  "dior_i20": ["Mandarin", "Bergamot", "Grasse Rose"," Peony","Patchouli","Rosewood"],
  "dior_i21": ["Sicilian Mandarin", "Peach", "Peony","Damascus Rose","White Musk","Cedar"],
  "dior_i22": ["Sicilian Mandarin", " Lemon", "Grasse Rose","Damask Rose","","White Musk"],
  "dior_i23": ["Mandarin Orange", "Neroli", " Damask Rose","Jasmine","Patchouli","Musk"],
  "dior_i24": ["Mandarin Orange", "Bergamot", "Grasse Rose","Jasmine","Patchouli","Musk"],
  "dior_i25": ["Mandarin Orange", "Bergamot", "Grasse Rose"," Peony","Rosewood","Musk"],
  "dior_i26": ["Sicilian Mandarin", "Peach", "Damascus Rose","Peony","White Musk","Cedar"],
  "versace_i27": ["Pomegranate", "Yuzu", "Lotus","Peony","Amber"," Mahogany Wood"],
  "versace_i28": ["Pomegranate", "Yuzu", "Lotus","Peony","Amber","Musk"],   
  "versace_i29": ["Neroli", "Pear","Freesia","Orange Blossom","Amber","Guaiac Wood"],
  "versace_i30": ["Lemon", "Green Apple", "Peony","Jasmine","Sandalwood","Vanilla"],
  "versace_i31": ["Ginger", "Cardamom", "Ylang-Ylang","Tuberose","Sandalwood","Amber"],
  "versace_i32": ["Granny Smith Apple","Blackcurrant","Jasmine","Petalia","Patchouli","Black Cedar"],
  "versace_i33": ["Mandarin Orange", "Bergamot", "Pear", "Purple Freesia","Cedarwood","Belambra Tree"],
  
};

export type PerfumeDetails = {
    id: number;
    name: string;
    price: number;
    imageUrl: string;
    volume: number;
    brandName: string;
}