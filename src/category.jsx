import React, { useState, useEffect } from 'react';
import './categorysection.css';

const categories = [
  { id: 'women', name: "Women's", sub: ["All", "Tops", "Dresses", "Jeans", "Footwear", "Handbags", "Accessories", "Beauty"], color: "#fbe4e5" },
  { id: 'men', name: "Men's", sub: ["All", "Shirts", "Jeans", "Ethnic", "Suits", "Footwear", "Fragrance", "Accessories"], color: "#e8edf5" }
];

const CategorySection = () => {
  const [activeIdx, setActiveIdx] = useState(0); 
  const [activeSub, setActiveSub] = useState("All");
  const current = categories[activeIdx];

  useEffect(() => {
    setActiveSub("All");
  }, [activeIdx]);

  const getProductData = (index) => {
    const cloudName = "do1hlxkk6";
    const catalog = {
      women: {
        All: [
          { id: "V_Neck_Tie-Up_Bell_Sleeve_Floral_Crop_Top_in_Pink_mszeox", name: "Floral Summer Top", price: "899" },
          { id: "1333_7745_334_of_e0wyhb", name: "High-Rise Shorts", price: "1,899" },
          { id: "fr12241857_xo6bzc", name: "Chiffon Saree", price: "2,299" }
        ],
        Tops: [
          { id: "thumb2-4_ejgbpl", name: "Floral Top", price: "599" }, 
          { id: "1597263_01_mw2xiy", name: "Effortless everyday style;", price: "1,299" }, 
          { id: "653836780_c_magmbh", name: "Cotton Camisole", price: "799" }
        ],
        Dresses: [
          { id: "Dillon_Espresso_01_XS_cq29kl", name: "party Ready", price: "2,299" }, 
          { id: "24SS5337_CB-B-BL_1_rhtacg", name: "Coastal Floral Dream", price: "1,800" }, 
          { id: "635e29037403ec6f010f8f6f-summer-dresses-for-women-2022-women-s_wpc6uj", name: "Summer Dress", price: "999" }
        ],
        Jeans: [
          { id: "American-Tall-Sarah-MID-RISE-SKINNY-Jean-Blue-front_naeuho", name: "High-Rise Denim", price: "1,899" }, 
          { id: "s7-AI211969378001_alternate10_rbk6o4", name: "Wide Leg Blue", price: "2,499" }, 
          { id: "MP000000023423495_437Wx649H_202408242306101_jjbukr", name: " Grey Bootleg jeans", price: "1,999" }
        ],
        Footwear: [
          { id: "SLVE021_20SILVER-featured_fyinpf", name: "Silver Heels", price: "1,299" }, 
          { id: "ALO_SUNSET-SNEAKER_PDP_JISOO_1_750x_egvhri", name: "Sneakers", price: "2,899" }, 
          { id: "59f495614079Brown_3_a4nddj", name: "Sandals", price: "799" }
        ],
        Handbags: [
          { id: "cv934_imblk_a0_fq16fb", name: "Luxe Shoulder bag", price: "3,200" }, 
          { id: "cb36396ea6b2824175fd8d87444ba8b8_vjojmn", name: "Classic Clutch", price: "1,800" }, 
          { id: "257442_JET-BLACK_2_humddu", name: "Crossbody Bag", price: "2,400" }
        ],
        Accessories: [
          { id: "Necklaces_CategoryCards_02_obuozg", name: "minimal Jewellery Set", price: "999" }, 
          { id: "https_3A_2F_2Fs3.store.hypebeast.com_2Fmedia_2Fimage_2Fa4_2F6b_2FSunglasses-7-h-women-805fe_jhyaeg", name: "Designer Shades", price: "1,499" }, 
          { id: "CF.1012.MG.1_1_p9wjfi", name: "Classic Wrist Watch", price: "699" }
        ],
        Beauty: [
          { id: "mac_sku_S4SQ21_1x1_5_nk3svq", name: "Matte Lipstick", price: "599" }, 
          { id: "B_SGF_10_M1_punjab_c2000x2000_yzuz8r", name: "Glow Foundation", price: "1,100" }, 
          { id: "8d105655-5544-44ba-b9c5-1155ee88d7ee-1000x1000-ZuwouJncJXSLjxzdQDilWHybKKuRxsopqsSJB8WQ_c97mnq", name: "Chanel Chance Luxury Perfume", price: "19,999" }
        ]
      },
      men: {
        All: [
          { id: "image_w1tefl", name: "Linen Shirt", price: "1,499" },
          { id: "AFD_1804_1_uethyr", name: "Navy Suit", price: "5,999" },
          { id: "s-l1200_z61twz", name: "Fragrance", price: "699" }
        ],
        Shirts: [
          { id: "Uathayam_0705202421251_lvkmor", name: "Formal Shirts", price: "1,399" }, 
          { id: "image_mxbijq", name: " T-Shirt", price: "899" }, 
          { id: "CSMOVSRT7609_1_b3309dc8-5414-4cf1-b982-690b7e08d5b1_kc0aku", name: "Checked", price: "1,299" }
        ],
        Jeans: [
          { id: "BM22721_035BM22721_r5fo2w", name: "Slim Fit", price: "1,899" },
          { id: "81GFyf5BmyL._AC_UY1100__ueg5sh", name: "Cargo Denim", price: "2,200" },
          { id: "0cee299231fc653299eb552e51cf232c_x8bywp", name: "Ripped Blue", price: "1,999" }
        ],
        Ethnic: [
          { id: "wedding-sherwani-mens_jhwtzi", name: "Silk Sherwani", price: "9,500" }, 
          { id: "RTKB00956-B9_3__57637.1605647865_sfuuyd", name: "Kurta", price: "1,800" }, 
          { id: "LK-NFoil-11-Blue-Pyj-12-NJ-FoilLin-423-Crm-1_61adf123-54a2-40ed-8739-ec01fae2aead_f3s3ks", name: "Nehru Jacket", price: "2,400" }
        ],
        Suits: [
          { id: "Black3PieceSuit_1445x_t3ymoj", name: "Modern Gentelman Suit", price: "5,999" },
          { id: "tb022js_270_a_ibgpxk", name: "Charcoal Tux", price: "7,999" },
          { id: "db1b37b2-ffc5-4ca6-8216-c4b5cf306b86_kdrf87", name: "Casual Blazer Set", price: "4,500" }
        ],
        Footwear: [
          { id: "34-formal_shoes_1000x_b7plei", name: "Formal Shoes", price: "2,500" },
          { id: "png_nsmtlw", name: "Sport Shoes", price: "3,200" },
          { id: "95eb4259-60c0-4b3f-be90-63b8880b3e48.__CR0_0_800_600_PT0_SX800_V1____ufe04x", name: " Everyday Comfort", price: "2,800" }
        ],
        Fragrance: [
          { id: "81msGH1muhL_hk5vtp", name: "Adidas Ice Dive", price: "799" }, 
          { id: "81FXdF8XUdL._AC_UF1000_1000_QL80__wjcw6h", name: "Exquisite Fragrance", price: "3,100" }, 
          { id: "71mqYR5fkzL._AC_UF350_350_QL80__g4ghj8", name: "Midnight Oud", price: "5,100" }
        ],
        Accessories: [
          { id: "90110WL04_1_tl6apk", name: "Watch", price: "4,999" }, 
          { id: "Black_870c378f-e4e2-4cfa-8825-59ad30fece89_la5dz3", name: "Leather Belt And  Wallet", price: "999" }, 
          { id: "aldo_s25_ramadan_m_nataniel_acc_00594_v5qzda", name: "Shades", price: "1,200" }
        ]
      }
    };

    const section = catalog[current.id] || catalog.women;
    const list = section[activeSub] || section.All || [];
    const item = list[index % list.length];
    
    return {
      url: `https://res.cloudinary.com/${cloudName}/image/upload/w_600,h_850,c_fill,g_auto/v1/${item.id}.jpg`,
      name: item.name,
      price: item.price
    };
  };

  return (
    <div className="page-wrapper" style={{ backgroundColor: current.color }}>
      <nav className="top-nav-preview">
        {categories.map((cat, i) => (
          <button 
            key={cat.id} 
            className={`nav-link ${activeIdx === i ? 'active' : ''}`}
            onClick={() => setActiveIdx(i)}
          >
            {cat.name}
          </button>
        ))}
      </nav>

      <main className="main-content">
        <div className="header-section">
          <h1 className="category-title">{current.name}</h1>
          <div className="sub-chips-row">
            {current.sub.map(sub => (
              <button 
                key={sub} 
                className={`sub-chip ${activeSub === sub ? 'active' : ''}`} 
                onClick={() => setActiveSub(sub)}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>

        <div className="items-grid">
          {[0, 1, 2].map(num => {
            const product = getProductData(num);
            return (
              <div key={num} className="product-card">
                <img src={product.url} alt={product.name} />
                <div className="product-details">
                  <h3>{product.name}</h3>
                  <p>₹{product.price}</p>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default CategorySection;