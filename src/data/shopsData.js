export const shopsData = [
    {
      id: "a1f5c6d2-4b3e-4f7a-9c8d-12e3f4a567b8",
      shopID: "shopify_001",
      shopName: "Stylish Apparel",
      shopURL: "https://stylish-apparel.myshopify.com",
      createdAt: "2025-01-15T10:20:30Z",
      updated: "2025-05-10T14:45:00Z",
      source: "shopify",
      status: "active",
      tickets: [
        {
          ticketId: "ticket-001",
          subject: "Product Upload Issue",
          status: "open",
          createdAt: "2025-05-15T10:20:30Z",
          updatedAt: "2025-05-15T10:20:30Z",
          unreadCount: 2,
          messages: [
            {
              messageId: "msg-001",
              content: "I'm having trouble uploading new products",
              senderId: "shopify_001",
              senderType: "user",
              createdAt: "2025-05-15T10:20:30Z",
              read: false
            },
            {
              messageId: "msg-002",
              content: "Can you please help me with this?",
              senderId: "shopify_001",
              senderType: "user",
              createdAt: "2025-05-15T10:21:30Z",
              read: false
            }
          ]
        }
      ],
      products: [
        {
          id: "p1a2b3c4-d5e6-7f8g-9h0i-j1k2l3m4n5o6",
          name: "Graphic Tee",
          description: "100% cotton, comfortable fit graphic t-shirt",
          images: [
            "https://cdn.shopify.com/s/files/1/001/graphic-tee-front.jpg",
            "https://cdn.shopify.com/s/files/1/001/graphic-tee-back.jpg"
          ],
          createdAt: "2025-01-16T08:00:00Z",
          updated: "2025-04-20T12:30:00Z",
          status: "active"
        },
        {
          id: "p2a2b3c4-d5e6-7f8g-9h0i-j1k2l3m4n5o7",
          name: "Denim Jacket",
          description: "Classic blue denim jacket with button closure",
          images: [
            "https://cdn.shopify.com/s/files/1/001/denim-jacket-front.jpg",
            "https://cdn.shopify.com/s/files/1/001/denim-jacket-back.jpg"
          ],
          createdAt: "2025-02-10T09:15:00Z",
          updated: "2025-05-05T11:00:00Z",
          status: "active"
        }
      ]
    },
    {
      id: "b2e6f7a8-5c4d-6e7f-8g9h-23i4j5k6l7m8",
      shopID: "wp_002",
      shopName: "Home Decor Haven",
      shopURL: "https://homedecorhaven.com",
      createdAt: "2025-02-01T11:00:00Z",
      updated: "2025-05-12T13:20:00Z",
      source: "wordpress",
      status: "active",
      products: [
        {
          id: "p3a4b5c6-d7e8-9f0g-1h2i-j3k4l5m6n7o8",
          name: "Rustic Wall Shelf",
          description: "Handcrafted wooden wall shelf with metal brackets",
          images: [
            "https://homedecorhaven.com/images/rustic-shelf-1.jpg",
            "https://homedecorhaven.com/images/rustic-shelf-2.jpg"
          ],
          createdAt: "2025-02-05T14:00:00Z",
          updated: "2025-04-25T10:00:00Z",
          status: "active"
        },
        {
          id: "p4a4b5c6-d7e8-9f0g-1h2i-j3k4l5m6n7o9",
          name: "Ceramic Vase",
          description: "Hand-painted ceramic vase in blue and white",
          images: [
            "https://homedecorhaven.com/images/ceramic-vase-1.jpg",
            "https://homedecorhaven.com/images/ceramic-vase-2.jpg"
          ],
          createdAt: "2025-02-07T16:30:00Z",
          updated: "2025-05-01T09:45:00Z",
          status: "out-of-stock"
        }
      ]
    },
    {
      id: "c3g7h8i9-6d5e-7f8g-9h0i-34j5k6l7m8n9",
      shopID: "shopify_003",
      shopName: "Fitness Gear Store",
      shopURL: "https://fitness-gear.myshopify.com",
      createdAt: "2025-03-10T07:45:00Z",
      updated: "2025-05-08T15:10:00Z",
      source: "shopify",
      status: "pending",
      products: [
        {
          id: "p5a6b7c8-d9e0-1f2g-3h4i-j5k6l7m8n9o0",
          name: "Yoga Mat",
          description: "Non-slip eco-friendly yoga mat, 6mm thickness",
          images: [
            "https://cdn.shopify.com/s/files/1/003/yoga-mat-top.jpg",
            "https://cdn.shopify.com/s/files/1/003/yoga-mat-bottom.jpg"
          ],
          createdAt: "2025-03-11T09:00:00Z",
          updated: "2025-04-30T10:20:00Z",
          status: "active"
        },
        {
          id: "p6a6b7c8-d9e0-1f2g-3h4i-j5k6l7m8n9o1",
          name: "Dumbbell Set",
          description: "Adjustable dumbbell set from 5 to 25 lbs",
          images: [
            "https://cdn.shopify.com/s/files/1/003/dumbbell-set-1.jpg",
            "https://cdn.shopify.com/s/files/1/003/dumbbell-set-2.jpg"
          ],
          createdAt: "2025-03-12T10:30:00Z",
          updated: "2025-05-06T13:00:00Z",
          status: "active"
        }
      ]
    },
    {
      id: "d4i9j0k1-7e6f-8g9h-0i1j-45k6l7m8n9o0",
      shopID: "wp_004",
      shopName: "Organic Foods Market",
      shopURL: "https://organicfoodsmkt.com",
      createdAt: "2025-01-20T12:00:00Z",
      updated: "2025-05-15T08:15:00Z",
      source: "wordpress",
      status: "active",
      products: [
        {
          id: "p7a8b9c0-d1e2-3f4g-5h6i-j7k8l9m0n1o2",
          name: "Raw Honey Jar",
          description: "500g pure raw honey from wildflowers",
          images: [
            "https://organicfoodsmkt.com/images/honey-jar-1.jpg",
            "https://organicfoodsmkt.com/images/honey-jar-2.jpg"
          ],
          createdAt: "2025-01-22T14:15:00Z",
          updated: "2025-05-02T11:30:00Z",
          status: "active"
        },
        {
          id: "p8a8b9c0-d1e2-3f4g-5h6i-j7k8l9m0n1o3",
          name: "Organic Almonds",
          description: "250g pack of raw organic almonds",
          images: [
            "https://organicfoodsmkt.com/images/almonds-1.jpg",
            "https://organicfoodsmkt.com/images/almonds-2.jpg"
          ],
          createdAt: "2025-01-25T09:45:00Z",
          updated: "2025-05-07T10:00:00Z",
          status: "active"
        }
      ]
    },
    {
      id: "e5j0k1l2-8f7g-9h0i-1j2k-56l7m8n9o0p1",
      shopID: "shopify_005",
      shopName: "Tech Gadgets Plus",
      shopURL: "https://techgadgetsplus.myshopify.com",
      createdAt: "2025-04-01T08:30:00Z",
      updated: "2025-05-14T12:00:00Z",
      source: "shopify",
      status: "active",
      products: [
        {
          id: "p9a0b1c2-d3e4-5f6g-7h8i-j9k0l1m2n3o4",
          name: "Wireless Earbuds",
          description: "Bluetooth 5.2, noise-cancelling earbuds",
          images: [
            "https://cdn.shopify.com/s/files/1/005/earbuds-1.jpg",
            "https://cdn.shopify.com/s/files/1/005/earbuds-2.jpg"
          ],
          createdAt: "2025-04-02T10:00:00Z",
          updated: "2025-05-09T11:25:00Z",
          status: "active"
        },
        {
          id: "p0a0b1c2-d3e4-5f6g-7h8i-j9k0l1m2n3o5",
          name: "Smart Watch",
          description: "Fitness tracker with heart-rate monitor",
          images: [
            "https://cdn.shopify.com/s/files/1/005/smartwatch-1.jpg",
            "https://cdn.shopify.com/s/files/1/005/smartwatch-2.jpg"
          ],
          createdAt: "2025-04-03T11:30:00Z",
          updated: "2025-05-11T14:10:00Z",
          status: "active"
        }
      ]
    },
    {
      id: "f6k1l2m3-9g8h-0i1j-2k3l-67m8n9o0p1q2",
      shopID: "wp_006",
      shopName: "Handmade Crafts",
      shopURL: "https://handmadecrafts.com",
      createdAt: "2025-03-05T13:20:00Z",
      updated: "2025-05-13T09:50:00Z",
      source: "wordpress",
      status: "inactive",
      products: [
        {
          id: "p1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6",
          name: "Crochet Blanket",
          description: "Handmade crochet blanket, 100% cotton",
          images: [
            "https://handmadecrafts.com/images/blanket-1.jpg",
            "https://handmadecrafts.com/images/blanket-2.jpg"
          ],
          createdAt: "2025-03-06T15:00:00Z",
          updated: "2025-05-01T10:15:00Z",
          status: "active"
        },
        {
          id: "p2b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p7",
          name: "Beaded Necklace",
          description: "Artisan beaded necklace with glass beads",
          images: [
            "https://handmadecrafts.com/images/necklace-1.jpg",
            "https://handmadecrafts.com/images/necklace-2.jpg"
          ],
          createdAt: "2025-03-07T16:45:00Z",
          updated: "2025-05-04T12:20:00Z",
          status: "active"
        }
      ]
    },
    {
      id: "g7l2m3n4-0h9i-1j2k-3l4m-78n9o0p1q2r3",
      shopID: "shopify_007",
      shopName: "Pet Supplies Co",
      shopURL: "https://pet-supplies.myshopify.com",
      createdAt: "2025-02-18T09:10:00Z",
      updated: "2025-05-16T07:40:00Z",
      source: "shopify",
      status: "active",
      products: [
        {
          id: "p3c4d5e6-f7g8-9h0i-1j2k-l3m4n5o6p7q8",
          name: "Dog Leash",
          description: "Adjustable nylon dog leash, 6 ft",
          images: [
            "https://cdn.shopify.com/s/files/1/007/dogleash-1.jpg",
            "https://cdn.shopify.com/s/files/1/007/dogleash-2.jpg"
          ],
          createdAt: "2025-02-20T11:25:00Z",
          updated: "2025-04-28T13:30:00Z",
          status: "active"
        },
        {
          id: "p4c4d5e6-f7g8-9h0i-1j2k-l3m4n5o6p7q9",
          name: "Cat Scratching Post",
          description: "Sisal rope scratching post with base",
          images: [
            "https://cdn.shopify.com/s/files/1/007/scratchpost-1.jpg",
            "https://cdn.shopify.com/s/files/1/007/scratchpost-2.jpg"
          ],
          createdAt: "2025-02-21T12:40:00Z",
          updated: "2025-05-03T15:50:00Z",
          status: "active"
        }
      ]
    },
    {
      id: "h8m3n4o5-1i0j-2k3l-4m5n-89o0p1q2r3s4",
      shopID: "wp_008",
      shopName: "Book Nook",
      shopURL: "https://booknook.com",
      createdAt: "2025-01-28T10:55:00Z",
      updated: "2025-05-14T08:05:00Z",
      source: "wordpress",
      status: "archived",
      products: [
        {
          id: "p5d6e7f8-g9h0-1i2j-3k4l-m5n6o7p8q9r0",
          name: "Mystery Novel",
          description: "Paperback mystery thriller novel",
          images: [
            "https://booknook.com/images/mystery-1.jpg",
            "https://booknook.com/images/mystery-2.jpg"
          ],
          createdAt: "2025-01-30T12:15:00Z",
          updated: "2025-05-04T10:00:00Z",
          status: "inactive"
        },
        {
          id: "p6d6e7f8-g9h0-1i2j-3k4l-m5n6o7p8q9r1",
          name: "Cookbook",
          description: "Hardcover cookbook with 100 recipes",
          images: [
            "https://booknook.com/images/cookbook-1.jpg",
            "https://booknook.com/images/cookbook-2.jpg"
          ],
          createdAt: "2025-02-02T09:35:00Z",
          updated: "2025-05-07T11:20:00Z",
          status: "active"
        }
      ]
    },
    {
      id: "i9n4o5p6-2j1k-3l4m-5n6o-90p1q2r3s4t5",
      shopID: "shopify_009",
      shopName: "Beauty Bliss",
      shopURL: "https://beauty-bliss.myshopify.com",
      createdAt: "2025-03-15T07:00:00Z",
      updated: "2025-05-17T14:25:00Z",
      source: "shopify",
      status: "active",
      products: [
        {
          id: "p7e8f9g0-h1i2-3j4k-5l6m-n7o8p9q0r1s2",
          name: "Lipstick Set",
          description: "Matte lipstick bundle of 5 shades",
          images: [
            "https://cdn.shopify.com/s/files/1/009/lipstick-1.jpg",
            "https://cdn.shopify.com/s/files/1/009/lipstick-2.jpg"
          ],
          createdAt: "2025-03-16T08:20:00Z",
          updated: "2025-05-11T09:10:00Z",
          status: "active"
        },
        {
          id: "p8e8f9g0-h1i2-3j4k-5l6m-n7o8p9q0r1s3",
          name: "Face Serum",
          description: "Hydrating vitamin C face serum, 30ml",
          images: [
            "https://cdn.shopify.com/s/files/1/009/serum-1.jpg",
            "https://cdn.shopify.com/s/files/1/009/serum-2.jpg"
          ],
          createdAt: "2025-03-17T10:45:00Z",
          updated: "2025-05-12T11:55:00Z",
          status: "active"
        }
      ]
    }
  ];