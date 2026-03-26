<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Hotel;
use App\Models\Room;

class HotelSeeder extends Seeder
{
    public function run(): void
    {
        $hotels = [
            [
                'hotel' => [
                    'name'        => 'Le Grand Dakar',
                    'description' => 'Hôtel de luxe au cœur de Dakar avec vue panoramique sur l\'océan Atlantique. Piscine infinity, spa et restaurants gastronomiques.',
                    'address'     => 'Avenue Léopold Sédar Senghor',
                    'city'        => 'Dakar',
                    'country'     => 'Sénégal',
                    'star_rating' => 5,
                    'phone'       => '+221 33 859 2700',
                    'email'       => 'contact@granddakar.sn',
                    'image'       => 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
                ],
                'rooms' => [
                    ['name' => 'Chambre Standard', 'type' => 'simple', 'description' => 'Chambre confortable avec vue sur la ville, climatisation et WiFi haut débit.', 'price_per_night' => 45000, 'capacity' => 2, 'quantity' => 15, 'amenities' => ['WiFi', 'Climatisation', 'TV', 'Salle de bain privée', 'Coffre-fort'], 'image' => 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800'],
                    ['name' => 'Chambre Deluxe', 'type' => 'double', 'description' => 'Spacieuse chambre double avec balcon et vue mer partielle.', 'price_per_night' => 75000, 'capacity' => 3, 'quantity' => 10, 'amenities' => ['WiFi', 'Climatisation', 'TV 55"', 'Balcon', 'Minibar', 'Baignoire'], 'image' => 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800'],
                    ['name' => 'Suite Présidentielle', 'type' => 'suite', 'description' => 'Suite luxueuse avec vue mer panoramique, jacuzzi privatif et salon séparé.', 'price_per_night' => 250000, 'capacity' => 4, 'quantity' => 3, 'amenities' => ['WiFi', 'Jacuzzi', 'Balcon Panoramique', 'Minibar', 'Vue mer', 'Butler privé', 'Salon'], 'image' => 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800'],
                    ['name' => 'Suite Familiale', 'type' => 'familiale', 'description' => 'Grande suite avec deux chambres séparées idéale pour les familles.', 'price_per_night' => 180000, 'capacity' => 6, 'quantity' => 5, 'amenities' => ['WiFi', 'Deux chambres', 'Cuisine équipée', 'TV', 'Climatisation'], 'image' => 'https://images.unsplash.com/photo-1596436889106-be35e843f974?w=800'],
                ]
            ],
            [
                'hotel' => [
                    'name'        => 'Hôtel Terrou-Bi',
                    'description' => 'Hôtel 5 étoiles situé sur la Corniche Ouest avec une plage privée et des équipements de classe mondiale.',
                    'address'     => 'Corniche Ouest, BP 3568',
                    'city'        => 'Dakar',
                    'country'     => 'Sénégal',
                    'star_rating' => 5,
                    'phone'       => '+221 33 859 2727',
                    'email'       => 'info@terrroubi.sn',
                    'image'       => 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
                ],
                'rooms' => [
                    ['name' => 'Chambre Vue Mer', 'type' => 'simple', 'description' => 'Chambre élégante avec vue directe sur l\'océan Atlantique.', 'price_per_night' => 95000, 'capacity' => 2, 'quantity' => 20, 'amenities' => ['WiFi', 'Vue mer', 'Climatisation', 'TV HD', 'Terrasse'], 'image' => 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800'],
                    ['name' => 'Junior Suite', 'type' => 'suite', 'description' => 'Suite avec coin salon et vue panoramique sur la mer.', 'price_per_night' => 150000, 'capacity' => 3, 'quantity' => 8, 'amenities' => ['WiFi', 'Vue mer', 'Jacuzzi', 'Salon', 'Minibar', 'Room service 24h'], 'image' => 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800'],
                    ['name' => 'Suite Royale', 'type' => 'suite', 'description' => 'Notre suite la plus luxueuse avec piscine privée et vue 360°.', 'price_per_night' => 400000, 'capacity' => 4, 'quantity' => 2, 'amenities' => ['Piscine privée', 'WiFi', 'Chef privé', 'Butler', 'Vue 360°', 'Jacuzzi'], 'image' => 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800'],
                ]
            ],
            [
                'hotel' => [
                    'name'        => 'Radisson Blu Dakar',
                    'description' => 'Hôtel moderne au centre des affaires de Dakar, idéal pour les voyageurs d\'affaires et de loisirs.',
                    'address'     => 'Route de la Corniche Est',
                    'city'        => 'Dakar',
                    'country'     => 'Sénégal',
                    'star_rating' => 4.5,
                    'phone'       => '+221 33 869 3700',
                    'email'       => 'info@radissonblu-dakar.com',
                    'image'       => 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
                ],
                'rooms' => [
                    ['name' => 'Chambre Business', 'type' => 'simple', 'description' => 'Chambre moderne équipée pour les voyageurs d\'affaires avec bureau et accès WiFi rapide.', 'price_per_night' => 60000, 'capacity' => 1, 'quantity' => 25, 'amenities' => ['WiFi Haut débit', 'Bureau', 'TV', 'Climatisation', 'Café/Thé'], 'image' => 'https://images.unsplash.com/photo-1505693314120-0d443867891c?w=800'],
                    ['name' => 'Chambre Supérieure', 'type' => 'double', 'description' => 'Grande chambre avec deux lits queen size et espace de travail.', 'price_per_night' => 85000, 'capacity' => 3, 'quantity' => 15, 'amenities' => ['WiFi', 'TV HD', 'Baignoire', 'Minibar', 'Vue piscine'], 'image' => 'https://images.unsplash.com/photo-1566195992011-5f6b21e539aa?w=800'],
                    ['name' => 'Suite Executive', 'type' => 'suite', 'description' => 'Suite avec salon et accès au lounge exécutif avec petit-déjeuner inclus.', 'price_per_night' => 130000, 'capacity' => 2, 'quantity' => 6, 'amenities' => ['WiFi', 'Lounge accès', 'Petit-déjeuner', 'Salon', 'TV 65"'], 'image' => 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800'],
                ]
            ],
            [
                'hotel' => [
                    'name'        => 'King Fahd Palace',
                    'description' => 'Palais hôtelier emblématique de Dakar offrant un service exceptionnel et des vues spectaculaires.',
                    'address'     => 'Avenue Cheikh Anta Diop',
                    'city'        => 'Dakar',
                    'country'     => 'Sénégal',
                    'star_rating' => 5,
                    'phone'       => '+221 33 869 1000',
                    'email'       => 'reservation@kingfahd.sn',
                    'image'       => 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800',
                ],
                'rooms' => [
                    ['name' => 'Chambre Classique', 'type' => 'simple', 'description' => 'Chambre élégante décorée dans un style arabo-africain raffiné.', 'price_per_night' => 80000, 'capacity' => 2, 'quantity' => 30, 'amenities' => ['WiFi', 'Climatisation', 'TV', 'Coffre-fort', 'Room service'], 'image' => 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800'],
                    ['name' => 'Suite Palace', 'type' => 'suite', 'description' => 'Somptueuse suite inspirée des palais orientaux avec décoration luxueuse.', 'price_per_night' => 300000, 'capacity' => 4, 'quantity' => 4, 'amenities' => ['WiFi', 'Bain hammam', 'Salon royal', 'Vue panoramique', 'Butler'], 'image' => 'https://images.unsplash.com/photo-1560347876-aeef00ee58a1?w=800'],
                    ['name' => 'Chambre Familiale', 'type' => 'familiale', 'description' => 'Chambre spacieuse avec lits supplémentaires pour toute la famille.', 'price_per_night' => 120000, 'capacity' => 5, 'quantity' => 8, 'amenities' => ['WiFi', 'Lits enfants', 'TV', 'Baignoire', 'Climatisation'], 'image' => 'https://images.unsplash.com/photo-1587985064135-0366536eab42?w=800'],
                ]
            ],
            [
                'hotel' => [
                    'name'        => 'Hôtel Savana',
                    'description' => 'Hôtel boutique au charme africain authentique, niché dans un cadre verdoyant au cœur de Dakar.',
                    'address'     => 'Rue de Thiong, Plateau',
                    'city'        => 'Dakar',
                    'country'     => 'Sénégal',
                    'star_rating' => 4,
                    'phone'       => '+221 33 889 2100',
                    'email'       => 'contact@savana-hotel.sn',
                    'image'       => 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
                ],
                'rooms' => [
                    ['name' => 'Chambre Savana', 'type' => 'simple', 'description' => 'Chambre décorée avec des tissus africains artisanaux et mobilier en bois local.', 'price_per_night' => 35000, 'capacity' => 2, 'quantity' => 12, 'amenities' => ['WiFi', 'Climatisation', 'TV', 'Moustiquaire', 'Ventilateur'], 'image' => 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800'],
                    ['name' => 'Suite Baobab', 'type' => 'suite', 'description' => 'Suite thématique inspirée des savanes africaines avec terrasse privée.', 'price_per_night' => 85000, 'capacity' => 3, 'quantity' => 4, 'amenities' => ['WiFi', 'Terrasse', 'Baignoire', 'Vue jardin', 'Décoration artisanale'], 'image' => 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800'],
                    ['name' => 'Bungalow Jardin', 'type' => 'double', 'description' => 'Bungalow indépendant entouré d\'un jardin tropical luxuriant.', 'price_per_night' => 65000, 'capacity' => 4, 'quantity' => 6, 'amenities' => ['WiFi', 'Jardin privé', 'Terrasse', 'Cuisine', 'Hamac'], 'image' => 'https://images.unsplash.com/photo-1601918774516-5e9a4f0f16d2?w=800'],
                ]
            ],
            [
                'hotel' => [
                    'name'        => 'Hôtel Lamantin Beach',
                    'description' => 'Resort de luxe sur la plage de Saly avec accès direct à la mer et animations quotidiennes.',
                    'address'     => 'BP 82, Saly Portudal',
                    'city'        => 'Saly',
                    'country'     => 'Sénégal',
                    'star_rating' => 5,
                    'phone'       => '+221 33 957 0777',
                    'email'       => 'resa@lamantin.com',
                    'image'       => 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
                ],
                'rooms' => [
                    ['name' => 'Chambre Plage', 'type' => 'simple', 'description' => 'Chambre avec accès direct à la plage et vue sur l\'océan.', 'price_per_night' => 110000, 'capacity' => 2, 'quantity' => 20, 'amenities' => ['WiFi', 'Accès plage', 'Vue mer', 'Climatisation', 'TV'], 'image' => 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800'],
                    ['name' => 'Villa Piscine', 'type' => 'suite', 'description' => 'Villa privée avec piscine à débordement face à l\'océan.', 'price_per_night' => 350000, 'capacity' => 6, 'quantity' => 5, 'amenities' => ['Piscine privée', 'WiFi', 'Chef', 'Vue mer', 'Jardin', 'Butler'], 'image' => 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800'],
                    ['name' => 'Bungalow Tropical', 'type' => 'double', 'description' => 'Bungalow romantique entouré de végétation tropicale.', 'price_per_night' => 145000, 'capacity' => 2, 'quantity' => 10, 'amenities' => ['WiFi', 'Terrasse', 'Hamac', 'Petit-déjeuner', 'Vue jardin'], 'image' => 'https://images.unsplash.com/photo-1439130490301-25e322d88054?w=800'],
                ]
            ],
            [
                'hotel' => [
                    'name'        => 'Hôtel La Résidence',
                    'description' => 'Hôtel de charme colonial au cœur de Saint-Louis, classé patrimoine UNESCO.',
                    'address'     => 'Rue Khalifa Ababacar Sy',
                    'city'        => 'Saint-Louis',
                    'country'     => 'Sénégal',
                    'star_rating' => 4,
                    'phone'       => '+221 33 961 1260',
                    'email'       => 'laresidence@orange.sn',
                    'image'       => 'https://images.unsplash.com/photo-1445991842772-097fea258e7b?w=800',
                ],
                'rooms' => [
                    ['name' => 'Chambre Coloniale', 'type' => 'simple', 'description' => 'Chambre au charme colonial avec mobilier d\'époque et vue sur le fleuve Sénégal.', 'price_per_night' => 40000, 'capacity' => 2, 'quantity' => 10, 'amenities' => ['WiFi', 'Vue fleuve', 'Climatisation', 'Ventilateur', 'TV'], 'image' => 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800'],
                    ['name' => 'Suite Historique', 'type' => 'suite', 'description' => 'Suite dans l\'ancienne demeure du gouverneur avec décoration d\'époque.', 'price_per_night' => 95000, 'capacity' => 3, 'quantity' => 3, 'amenities' => ['WiFi', 'Vue panoramique', 'Baignoire ancienne', 'Salon', 'Petit-déjeuner'], 'image' => 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800'],
                ]
            ],
            [
                'hotel' => [
                    'name'        => 'Lodge Fathala Wildlife',
                    'description' => 'Lodge écologique au cœur de la réserve naturelle de Fathala, entouré de girafes et lions.',
                    'address'     => 'Réserve de Fathala, Toubacouta',
                    'city'        => 'Toubacouta',
                    'country'     => 'Sénégal',
                    'star_rating' => 4,
                    'phone'       => '+221 77 633 3333',
                    'email'       => 'reservations@fathala.com',
                    'image'       => 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800',
                ],
                'rooms' => [
                    ['name' => 'Tente Safari', 'type' => 'simple', 'description' => 'Tente luxueuse au milieu de la savane avec vue sur les animaux sauvages.', 'price_per_night' => 85000, 'capacity' => 2, 'quantity' => 8, 'amenities' => ['WiFi', 'Vue savane', 'Moustiquaire', 'Terrasse', 'Safari inclus'], 'image' => 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800'],
                    ['name' => 'Bungalow Savane', 'type' => 'double', 'description' => 'Bungalow en bois avec terrasse privée donnant sur la réserve naturelle.', 'price_per_night' => 120000, 'capacity' => 4, 'quantity' => 5, 'amenities' => ['WiFi', 'Terrasse', 'Vue animaux', 'Petit-déjeuner', 'Guide safari'], 'image' => 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800'],
                    ['name' => 'Tree House', 'type' => 'suite', 'description' => 'Maison dans les arbres unique avec vue à 360° sur la réserve.', 'price_per_night' => 200000, 'capacity' => 2, 'quantity' => 2, 'amenities' => ['Vue 360°', 'Petit-déjeuner', 'Safari VIP', 'Guide privé', 'Dîner bush'], 'image' => 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800'],
                ]
            ],
            [
                'hotel' => [
                    'name'        => 'Hôtel Palm Beach',
                    'description' => 'Hôtel moderne avec piscine olympique et centre de bien-être complet à Ziguinchor.',
                    'address'     => 'Boulevard du General de Gaulle',
                    'city'        => 'Ziguinchor',
                    'country'     => 'Sénégal',
                    'star_rating' => 3.5,
                    'phone'       => '+221 33 991 2223',
                    'email'       => 'palmbeach@orange.sn',
                    'image'       => 'https://images.unsplash.com/photo-1551918120-9739cb430c6d?w=800',
                ],
                'rooms' => [
                    ['name' => 'Chambre Standard', 'type' => 'simple', 'description' => 'Chambre confortable avec accès piscine et vue sur le jardin tropical.', 'price_per_night' => 30000, 'capacity' => 2, 'quantity' => 20, 'amenities' => ['WiFi', 'Piscine accès', 'Climatisation', 'TV', 'Vue jardin'], 'image' => 'https://images.unsplash.com/photo-1631049552240-59c37f38802b?w=800'],
                    ['name' => 'Chambre Supérieure', 'type' => 'double', 'description' => 'Chambre supérieure avec balcon et vue sur le fleuve Casamance.', 'price_per_night' => 50000, 'capacity' => 3, 'quantity' => 10, 'amenities' => ['WiFi', 'Balcon', 'Vue fleuve', 'Climatisation', 'Minibar'], 'image' => 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800'],
                ]
            ],
            [
                'hotel' => [
                    'name'        => 'Hôtel Simenti',
                    'description' => 'Hôtel unique dans le Parc National du Niokolo-Koba, idéal pour les amateurs de nature et safari.',
                    'address'     => 'Parc National du Niokolo-Koba',
                    'city'        => 'Tambacounda',
                    'country'     => 'Sénégal',
                    'star_rating' => 3,
                    'phone'       => '+221 33 981 1025',
                    'email'       => 'simenti@senegalparks.sn',
                    'image'       => 'https://images.unsplash.com/photo-1504214208698-ea1916a2195a?w=800',
                ],
                'rooms' => [
                    ['name' => 'Chambre Parc', 'type' => 'simple', 'description' => 'Chambre simple avec vue directe sur le parc national et ses animaux.', 'price_per_night' => 25000, 'capacity' => 2, 'quantity' => 15, 'amenities' => ['Vue parc', 'Moustiquaire', 'Ventilateur', 'Petit-déjeuner', 'Guide'], 'image' => 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800'],
                    ['name' => 'Bungalow Nature', 'type' => 'double', 'description' => 'Bungalow en pleine nature avec terrasse panoramique sur le fleuve Gambie.', 'price_per_night' => 45000, 'capacity' => 4, 'quantity' => 6, 'amenities' => ['Vue fleuve', 'Terrasse', 'Moustiquaire', 'Safari', 'Pension complète'], 'image' => 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800'],
                    ['name' => 'Suite Safari', 'type' => 'suite', 'description' => 'Suite premium avec safari privé quotidien et dîner en pleine nature.', 'price_per_night' => 90000, 'capacity' => 2, 'quantity' => 2, 'amenities' => ['Safari privé', 'Dîner bush', 'Guide expert', 'Vue 360°', 'Pension complète'], 'image' => 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800'],
                ]
            ],
        ];

        foreach ($hotels as $data) {
            $hotel = Hotel::create($data['hotel']);

            foreach ($data['rooms'] as $roomData) {
                Room::create([
                    ...$roomData,
                    'hotel_id'     => $hotel->id,
                    'is_available' => true,
                ]);
            }
        }
    }
}
