import React from 'react';
import { motion } from 'motion/react';

interface SweetArtworkProps {
  sweetId: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  interactive?: boolean;
}

export const SweetArtwork: React.FC<SweetArtworkProps> = ({
  sweetId,
  size = 'md',
  className = '',
  interactive = true
}) => {
  const dimensionClass =
    size === 'sm' ? 'w-14 h-14' :
    size === 'lg' ? 'w-44 h-44 sm:w-52 sm:h-52' :
    'w-28 h-28 sm:w-32 sm:h-32';

  // Render highly distinct, visually recognizable silhouettes and textures for each sweet
  const renderSweetShape = () => {
    switch (sweetId) {
      // 1. KAJU KATLI: Sharp diamond rhombuses with silver vark
      case 'kaju-katli':
        return (
          <g transform="translate(10, 8)">
            {/* Bottom shadow diamond */}
            <polygon points="40,24 68,48 40,72 12,48" fill="#e7e5e4" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.15))" />
            {/* Front diamond */}
            <polygon points="36,14 64,38 36,62 8,38" fill="#fafaf9" filter="drop-shadow(0 6px 10px rgba(0,0,0,0.2))" />
            <polygon points="36,14 64,38 36,62 8,38" fill="url(#silverSheen)" opacity="0.8" />
            {/* Edible silver foil crackles */}
            <path d="M 22 34 L 34 40 L 40 30" stroke="#cbd5e1" strokeWidth="1.5" fill="none" opacity="0.9" />
            <polygon points="26,30 32,32 30,36" fill="#ffffff" />
            <polygon points="42,42 46,38 48,44" fill="#ffffff" />
          </g>
        );

      // 2. JALEBI: Concentric crispy pretzel loops in bright saffron
      case 'jalebi':
        return (
          <g transform="translate(10, 10)">
            {/* Interlaced concentric loops */}
            <path
              d="M 40 40 
                 m -24 0 
                 a 24 24 0 1 0 48 0 
                 a 18 18 0 1 0 -36 0 
                 a 12 12 0 1 0 24 0 
                 a 6 6 0 1 0 -12 0"
              stroke="url(#jalebiOrange)"
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
              filter="drop-shadow(0 4px 8px rgba(194, 65, 12, 0.5))"
            />
            {/* Overlapping figure-eight swirl */}
            <circle cx="28" cy="30" r="10" stroke="#f97316" strokeWidth="6" fill="none" opacity="0.9" />
            <circle cx="52" cy="46" r="11" stroke="#ea580c" strokeWidth="6" fill="none" opacity="0.8" />
            {/* Sugar syrup glistening droplets */}
            <circle cx="34" cy="24" r="2.5" fill="#fef08a" opacity="0.95" />
            <circle cx="48" cy="54" r="2" fill="#fef08a" opacity="0.9" />
            <circle cx="26" cy="48" r="2" fill="#fef08a" opacity="0.9" />
          </g>
        );

      // 3. GULAB JAMUN: Dark bronze spheres in golden syrup bowl
      case 'gulab-jamun':
        return (
          <g>
            {/* Porcelain / Glass syrup bowl */}
            <ellipse cx="50" cy="74" rx="42" ry="16" fill="#b45309" opacity="0.3" />
            <ellipse cx="50" cy="72" rx="38" ry="13" fill="#d97706" opacity="0.4" />
            {/* Left Jamun */}
            <circle cx="35" cy="52" r="19" fill="url(#bronzeGradient)" filter="drop-shadow(0 4px 6px rgba(46, 5, 5, 0.45))" />
            {/* Right Jamun */}
            <circle cx="65" cy="54" r="18" fill="url(#bronzeGradient)" filter="drop-shadow(0 4px 6px rgba(46, 5, 5, 0.45))" />
            {/* Front Jamun */}
            <circle cx="50" cy="42" r="22" fill="url(#bronzeGradient)" filter="drop-shadow(0 6px 10px rgba(46, 5, 5, 0.55))" />
            <circle cx="44" cy="34" r="5" fill="#fef08a" opacity="0.6" filter="blur(1px)" />
            {/* Pistachio & saffron garnish */}
            <rect x="42" y="32" width="6" height="2" rx="1" fill="#15803d" transform="rotate(-20 42 32)" />
            <rect x="53" y="36" width="5" height="1.5" rx="0.5" fill="#16a34a" transform="rotate(35 53 36)" />
            <path d="M 45 44 Q 48 40 54 44" stroke="#dc2626" strokeWidth="1.2" fill="none" />
          </g>
        );

      // 4. RASGULLA: Pure spongy white round in syrup bowl
      case 'rasgulla':
        return (
          <g>
            {/* Glass bowl rim */}
            <ellipse cx="50" cy="74" rx="40" ry="14" fill="#38bdf8" opacity="0.2" />
            {/* Back spongy balls */}
            <circle cx="34" cy="54" r="19" fill="url(#chhenaGradient)" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.1))" />
            <circle cx="66" cy="56" r="18" fill="url(#chhenaGradient)" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.1))" />
            {/* Front spongy ball */}
            <circle cx="50" cy="40" r="22" fill="url(#chhenaGradient)" filter="drop-shadow(0 6px 12px rgba(0,0,0,0.15))" />
            {/* Spongy texture pore dimples */}
            <circle cx="46" cy="35" r="1.2" fill="#94a3b8" opacity="0.5" />
            <circle cx="54" cy="40" r="1.2" fill="#94a3b8" opacity="0.5" />
            <circle cx="43" cy="44" r="1" fill="#94a3b8" opacity="0.5" />
            <circle cx="50" cy="34" r="2" fill="#f59e0b" opacity="0.8" />
          </g>
        );

      // 5. RASMALAI: Flattened cream discs in saffron yellow rabri milk
      case 'rasmalai':
        return (
          <g>
            {/* Saffron yellow rabri milk pool */}
            <ellipse cx="50" cy="65" rx="44" ry="24" fill="#fef08a" />
            <ellipse cx="50" cy="63" rx="40" ry="20" fill="#fde047" opacity="0.85" />
            {/* Flat poached chhena discs */}
            <ellipse cx="38" cy="56" rx="19" ry="11" fill="#fffbeb" filter="drop-shadow(0 3px 5px rgba(180,83,9,0.2))" />
            <ellipse cx="62" cy="54" rx="18" ry="11" fill="#fffbeb" filter="drop-shadow(0 3px 5px rgba(180,83,9,0.2))" />
            <ellipse cx="50" cy="44" rx="22" ry="13" fill="#fffbeb" filter="drop-shadow(0 4px 8px rgba(180,83,9,0.3))" />
            {/* Kesar strands & sliced pistachios */}
            <path d="M 44 42 Q 48 38 52 44" stroke="#dc2626" strokeWidth="1.5" fill="none" />
            <rect x="40" y="45" width="5" height="2" rx="1" fill="#15803d" />
            <rect x="56" y="42" width="4" height="2" rx="1" fill="#16a34a" transform="rotate(45 56 42)" />
          </g>
        );

      // 6. MYSORE PAK: Sharp rectangular 3D porous honeycomb block
      case 'mysore-pak':
      case 'milk-mysore-pak':
        return (
          <g transform="translate(10, 16)">
            {/* 3D block top face */}
            <polygon points="15,16 35,4 75,4 55,16" fill="#fde047" />
            {/* Front face with porous texture */}
            <polygon points="15,16 55,16 55,48 15,48" fill="url(#mysorePakGradient)" filter="drop-shadow(0 6px 10px rgba(180,83,9,0.35))" />
            {/* Right 3D side face */}
            <polygon points="55,16 75,4 75,36 55,48" fill="#a16207" />
            {/* Honeycomb pores */}
            <circle cx="26" cy="26" r="2" fill="#78350f" opacity="0.6" />
            <circle cx="38" cy="24" r="2.5" fill="#78350f" opacity="0.7" />
            <circle cx="46" cy="32" r="2" fill="#78350f" opacity="0.6" />
            <circle cx="28" cy="38" r="2" fill="#78350f" opacity="0.65" />
            <circle cx="42" cy="40" r="2.5" fill="#78350f" opacity="0.7" />
          </g>
        );

      // 7. POOTHAREKULU: Translucent folded wafer paper roll with jaggery inside
      case 'pootharekulu':
        return (
          <g transform="translate(10, 16)">
            {/* Folded thin rice paper roll */}
            <rect x="8" y="22" width="64" height="26" rx="6" fill="#fffdfa" stroke="#e2e8f0" strokeWidth="1" filter="drop-shadow(0 6px 12px rgba(0,0,0,0.15))" />
            {/* Translucent internal jaggery & nut layer strip */}
            <rect x="12" y="32" width="56" height="6" rx="2" fill="#d97706" opacity="0.8" />
            {/* Fine paper fold lines */}
            <line x1="8" y1="28" x2="72" y2="28" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 2" />
            <line x1="8" y1="42" x2="72" y2="42" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 2" />
            {/* Ghee gloss sheen & nut specks */}
            <circle cx="25" cy="34" r="1.5" fill="#fef08a" />
            <circle cx="42" cy="35" r="1.5" fill="#fef08a" />
            <circle cx="58" cy="34" r="1.5" fill="#fef08a" />
          </g>
        );

      // 8. KAJJIKAYALU: Crescent half-moon turnover with braided rim
      case 'kajjikayalu':
        return (
          <g transform="translate(12, 16)">
            {/* Half-moon crescent body */}
            <path
              d="M 8 46 A 38 38 0 0 1 68 46 Z"
              fill="url(#kajjikayaGold)"
              filter="drop-shadow(0 6px 10px rgba(180,83,9,0.35))"
            />
            {/* Braided pinched rim frill */}
            <path
              d="M 8 46 C 14 52, 18 46, 24 52 C 30 46, 34 52, 40 46 C 46 52, 50 46, 56 52 C 62 46, 68 52, 68 46"
              stroke="#b45309"
              strokeWidth="3"
              fill="none"
            />
            {/* Golden blisters from ghee frying */}
            <circle cx="28" cy="30" r="2" fill="#fef08a" opacity="0.8" />
            <circle cx="44" cy="25" r="2.5" fill="#fef08a" opacity="0.8" />
            <circle cx="52" cy="34" r="1.8" fill="#fef08a" opacity="0.8" />
          </g>
        );

      // 9. MODAK: Pointed teardrop steamed dumpling with vertical pleats
      case 'modak':
        return (
          <g transform="translate(15, 10)">
            {/* Distinct steamed dumpling shape */}
            <path
              d="M 35 12 C 28 26, 10 44, 14 58 C 18 68, 52 68, 56 58 C 60 44, 42 26, 35 12 Z"
              fill="#fffdf5"
              stroke="#e2e8f0"
              strokeWidth="1.2"
              filter="drop-shadow(0 6px 12px rgba(0,0,0,0.15))"
            />
            {/* Distinct steamed vertical pleat lines */}
            <path d="M 35 14 Q 26 38 22 60" stroke="#cbd5e1" strokeWidth="1.5" fill="none" />
            <path d="M 35 14 Q 35 38 35 64" stroke="#cbd5e1" strokeWidth="1.5" fill="none" />
            <path d="M 35 14 Q 44 38 48 60" stroke="#cbd5e1" strokeWidth="1.5" fill="none" />
            {/* Pure ghee & kesar drop at apex */}
            <circle cx="35" cy="14" r="3" fill="#f59e0b" />
          </g>
        );

      // 10. GHEVAR: Large circular honeycomb disc with center hole and rabri
      case 'ghevar':
        return (
          <g transform="translate(10, 10)">
            {/* Big honeycomb lattice disc */}
            <circle cx="40" cy="40" r="34" fill="#d97706" filter="drop-shadow(0 6px 12px rgba(180,83,9,0.4))" />
            <circle cx="40" cy="40" r="12" fill="#faf7f2" />
            {/* Perforated honeycomb texture */}
            <circle cx="40" cy="40" r="25" stroke="#fef08a" strokeWidth="2.5" strokeDasharray="3 3" fill="none" />
            <circle cx="40" cy="40" r="18" stroke="#b45309" strokeWidth="1.5" strokeDasharray="2 3" fill="none" />
            {/* Malai Rabdi crown & dry fruit flakes */}
            <ellipse cx="40" cy="30" rx="16" ry="6" fill="#fef9c3" opacity="0.9" />
            <circle cx="34" cy="29" r="1.8" fill="#15803d" />
            <circle cx="46" cy="30" r="1.8" fill="#dc2626" />
          </g>
        );

      // 11. GAJAR KA HALWA: Ruby red carrot pudding bowl
      case 'gajar-ka-halwa':
        return (
          <g transform="translate(10, 10)">
            {/* Traditional brass bowl */}
            <ellipse cx="40" cy="62" rx="36" ry="14" fill="#78350f" />
            <ellipse cx="40" cy="58" rx="34" ry="12" fill="#b45309" />
            {/* Rich ruby red carrot mound */}
            <path d="M 10 54 Q 40 28 70 54 Z" fill="url(#carrotRedGradient)" filter="drop-shadow(0 4px 8px rgba(153, 27, 27, 0.4))" />
            {/* Shredded texture marks */}
            <path d="M 22 46 Q 30 42 38 48" stroke="#ef4444" strokeWidth="1.5" fill="none" />
            <path d="M 36 40 Q 45 36 54 42" stroke="#ef4444" strokeWidth="1.5" fill="none" />
            {/* Ghee-toasted cashews & raisins */}
            <ellipse cx="32" cy="42" rx="5" ry="3" fill="#fef3c7" stroke="#991b1b" strokeWidth="0.5" transform="rotate(-20 32 42)" />
            <ellipse cx="48" cy="44" rx="5" ry="3" fill="#fef3c7" stroke="#991b1b" strokeWidth="0.5" transform="rotate(30 48 44)" />
            <circle cx="42" cy="48" r="2" fill="#78350f" />
          </g>
        );

      // 12. ARISELU: Flat dark jaggery disc covered in white sesame seeds
      case 'ariselu':
        return (
          <g>
            {/* Dark mahogany flattened jaggery disc */}
            <ellipse cx="50" cy="50" rx="35" ry="24" fill="url(#ariseluGradient)" filter="drop-shadow(0 6px 12px rgba(67, 20, 7, 0.45))" />
            <ellipse cx="46" cy="45" rx="20" ry="10" fill="#b45309" opacity="0.4" />
            {/* White sesame seeds (Nuvvulu) distinctly speckled */}
            {Array.from({ length: 18 }).map((_, i) => {
              const x = 28 + (i * 7) % 44;
              const y = 38 + ((i * 5) % 22);
              return <ellipse key={i} cx={x} cy={y} rx="2" ry="1.2" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.5" transform={`rotate(${i * 30} ${x} ${y})`} />;
            })}
          </g>
        );

      // 13. BOBBATLU / PURAN POLI: Griddled round flatbread with ghee
      case 'bobbatlu':
        return (
          <g>
            {/* Golden round flatbread */}
            <ellipse cx="50" cy="50" rx="36" ry="26" fill="url(#bobbatluGold)" filter="drop-shadow(0 6px 10px rgba(180,83,9,0.3))" />
            {/* Tawa roasted brown freckles */}
            <circle cx="38" cy="42" r="3" fill="#78350f" opacity="0.5" />
            <circle cx="56" cy="48" r="2.5" fill="#78350f" opacity="0.55" />
            <circle cx="48" cy="55" r="3.5" fill="#78350f" opacity="0.45" />
            <circle cx="32" cy="52" r="2" fill="#78350f" opacity="0.5" />
            {/* Melting ghee puddle on top */}
            <ellipse cx="46" cy="44" rx="10" ry="6" fill="#fef08a" opacity="0.6" />
          </g>
        );

      // 14. DOUBLE KA MEETHA: Golden fried bread triangle with rabri
      case 'double-ka-meetha':
        return (
          <g transform="translate(10, 12)">
            {/* Golden fried bread triangle */}
            <polygon points="12,62 40,14 68,62" fill="url(#doubleKaMeethaGradient)" filter="drop-shadow(0 6px 12px rgba(180,83,9,0.4))" />
            {/* Rabri cream layer */}
            <polygon points="20,56 40,24 60,56" fill="#fef9c3" opacity="0.8" />
            {/* Silver vark & sliced nuts */}
            <polygon points="36,32 44,30 42,38" fill="#ffffff" />
            <circle cx="35" cy="45" r="2" fill="#15803d" />
            <circle cx="45" cy="48" r="2" fill="#dc2626" />
          </g>
        );

      // 15. NETHI BANDAR BURFI (Machilipatnam Special): Translucent dark gelatinous square with whole cashews
      case 'nethi-bandar-burfi':
      case 'bandar-halwa':
        return (
          <g transform="translate(12, 12)">
            {/* 3D dark mahogany wheat halwa block */}
            <polygon points="12,18 32,6 72,6 52,18" fill="#92400e" />
            <polygon points="12,18 52,18 52,56 12,56" fill="url(#halwaDarkGradient)" filter="drop-shadow(0 6px 14px rgba(67, 20, 7, 0.6))" />
            <polygon points="52,18 72,6 72,44 52,56" fill="#290b02" />
            {/* Pure ghee surface sheen */}
            <line x1="16" y1="22" x2="48" y2="22" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />
            {/* Whole toasted cashews embedded */}
            <ellipse cx="28" cy="34" rx="8" ry="4.5" fill="#fef3c7" stroke="#78350f" strokeWidth="1" transform="rotate(-25 28 34)" />
            <ellipse cx="40" cy="46" rx="7" ry="4" fill="#fef3c7" stroke="#78350f" strokeWidth="1" transform="rotate(30 40 46)" />
          </g>
        );

      // 16. KOVA BILLALU / KOVA BALLS (Machilipatnam Special): Cream stamped round disc with floral imprint
      case 'kova-billalu':
      case 'palakova':
      case 'peda':
        return (
          <g transform="translate(10, 10)">
            {/* Thick round disc of caramelized milk mawa */}
            <ellipse cx="40" cy="40" rx="32" ry="24" fill="url(#kovaGradient)" filter="drop-shadow(0 6px 10px rgba(180,83,9,0.35))" />
            {/* Center traditional wooden stamp indentation */}
            <ellipse cx="40" cy="38" rx="14" ry="9" fill="#d97706" opacity="0.35" />
            {/* Floral petal impression */}
            <circle cx="40" cy="38" r="4" fill="#fef3c7" />
            <circle cx="40" cy="32" r="2.5" fill="#b45309" opacity="0.6" />
            <circle cx="40" cy="44" r="2.5" fill="#b45309" opacity="0.6" />
            <circle cx="34" cy="38" r="2.5" fill="#b45309" opacity="0.6" />
            <circle cx="46" cy="38" r="2.5" fill="#b45309" opacity="0.6" />
            {/* Cardamom speck */}
            <circle cx="40" cy="38" r="1.2" fill="#15803d" />
          </g>
        );

      // 17. GHEE MADATA KAJALU (Machilipatnam Special) / KAJA: Multi-layered folded tubular ribbon with syrup
      case 'ghee-madata-kajalu':
      case 'kaja':
        return (
          <g transform="translate(10, 12)">
            {/* Flaky multi-layered folded ribbon pastry */}
            <ellipse cx="40" cy="38" rx="34" ry="20" fill="url(#kajjikayaGold)" filter="drop-shadow(0 6px 12px rgba(180,83,9,0.4))" />
            {/* Internal ribbon layer folds */}
            <ellipse cx="40" cy="38" rx="26" ry="14" fill="none" stroke="#b45309" strokeWidth="2.5" />
            <ellipse cx="40" cy="38" rx="18" ry="9" fill="none" stroke="#b45309" strokeWidth="2" />
            <ellipse cx="40" cy="38" rx="10" ry="5" fill="#78350f" />
            {/* Glistening sugar syrup droplets */}
            <circle cx="50" cy="28" r="2.5" fill="#fef08a" opacity="0.95" />
            <circle cx="30" cy="44" r="2" fill="#fef08a" opacity="0.9" />
          </g>
        );

      // 18. BELLAM CHALIMIDI (Machilipatnam Special): Soft ivory dome with copra chips
      case 'bellam-chalimidi':
      case 'chalimidi':
        return (
          <g transform="translate(10, 10)">
            {/* Soft mound of damp rice jaggery dough */}
            <ellipse cx="40" cy="56" rx="34" ry="14" fill="#d97706" opacity="0.3" />
            <path d="M 12 52 Q 40 18 68 52 Z" fill="url(#chalimidiGradient)" filter="drop-shadow(0 6px 10px rgba(180,83,9,0.25))" />
            {/* Thin copra / dried coconut slivers */}
            <rect x="26" y="38" width="10" height="3" rx="1" fill="#fffbeb" stroke="#78350f" strokeWidth="0.5" transform="rotate(-25 26 38)" />
            <rect x="42" y="32" width="11" height="3.5" rx="1" fill="#fffbeb" stroke="#78350f" strokeWidth="0.5" transform="rotate(35 42 32)" />
            <rect x="36" y="44" width="8" height="3" rx="1" fill="#fffbeb" stroke="#78350f" strokeWidth="0.5" transform="rotate(10 36 44)" />
            <circle cx="48" cy="42" r="1.5" fill="#15803d" />
          </g>
        );

      // 19. NETHI BELLAM BOONDI (Machilipatnam Special) / BOONDI: Glistening jaggery boondi cluster
      case 'nethi-bellam-boondi':
      case 'kara-boondi':
        return (
          <g transform="translate(10, 10)">
            {/* Clustered boondi pearls */}
            {Array.from({ length: 22 }).map((_, i) => {
              const angle = (i * 16) * (Math.PI / 180);
              const dist = 6 + (i % 4) * 6.5;
              const x = 40 + Math.cos(angle) * dist;
              const y = 40 + Math.sin(angle) * dist;
              const isBellam = sweetId === 'nethi-bellam-boondi';
              return (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r={4}
                  fill={isBellam ? '#d97706' : '#ea580c'}
                  stroke={isBellam ? '#b45309' : '#c2410c'}
                  strokeWidth="0.8"
                  filter="drop-shadow(0 2px 3px rgba(0,0,0,0.2))"
                />
              );
            })}
            {/* Peanut or cashew nuts for savory / sweet */}
            <ellipse cx="38" cy="38" rx="6" ry="3.5" fill="#fef3c7" stroke="#78350f" strokeWidth="0.8" transform="rotate(-30 38 38)" />
            <ellipse cx="48" cy="45" rx="5" ry="3" fill="#fef3c7" stroke="#78350f" strokeWidth="0.8" transform="rotate(40 48 45)" />
            {sweetId === 'kara-boondi' && (
              <path d="M 28 32 Q 34 26 40 32" stroke="#15803d" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            )}
          </g>
        );

      // 20. SOAN PAPDI: Flaky layered rectangular cube with pistachio
      case 'soan-papdi':
        return (
          <g transform="translate(10, 15)">
            {/* Flaky cubic block */}
            <rect x="12" y="10" width="56" height="42" rx="3" fill="url(#soanPapdiGradient)" filter="drop-shadow(0 6px 10px rgba(180,83,9,0.3))" />
            {/* Fine filament strand layers */}
            <line x1="14" y1="20" x2="66" y2="20" stroke="#fde047" strokeWidth="1" strokeDasharray="3 2" />
            <line x1="14" y1="28" x2="66" y2="28" stroke="#fde047" strokeWidth="1" strokeDasharray="4 2" />
            <line x1="14" y1="36" x2="66" y2="36" stroke="#fde047" strokeWidth="1" strokeDasharray="3 2" />
            {/* Sliced pistachios & almonds */}
            <rect x="28" y="14" width="6" height="2" rx="1" fill="#15803d" />
            <rect x="42" y="15" width="6" height="2" rx="1" fill="#16a34a" transform="rotate(30 42 15)" />
            <circle cx="50" cy="16" r="1.5" fill="#fffbeb" />
          </g>
        );

      // 21. KALAKAND: Moist granular white milk cake cube with silver foil
      case 'kalakand':
        return (
          <g transform="translate(12, 14)">
            {/* Granular white-to-ivory square */}
            <rect x="10" y="10" width="56" height="44" rx="4" fill="#fafaf9" stroke="#e2e8f0" strokeWidth="1" filter="drop-shadow(0 6px 10px rgba(0,0,0,0.12))" />
            {/* Milk curd texture granules */}
            {Array.from({ length: 16 }).map((_, i) => (
              <circle key={i} cx={18 + (i * 8) % 40} cy={16 + (i * 6) % 32} r="1.5" fill="#cbd5e1" opacity="0.6" />
            ))}
            {/* Edible silver leaf patch */}
            <polygon points="26,18 42,16 38,26 22,24" fill="url(#silverSheen)" opacity="0.8" />
            {/* Pistachio flakes */}
            <circle cx="34" cy="34" r="1.8" fill="#15803d" />
            <circle cx="45" cy="30" r="1.8" fill="#15803d" />
          </g>
        );

      // 22. SHRIKHAND: Yellow saffron whipped curd swirl in terracotta pot
      case 'shrikhand':
        return (
          <g transform="translate(10, 10)">
            {/* Terracotta matka bowl */}
            <path d="M 12 50 C 14 68, 66 68, 68 50 Z" fill="#9a3412" filter="drop-shadow(0 6px 10px rgba(0,0,0,0.3))" />
            <ellipse cx="40" cy="50" rx="28" ry="10" fill="#c2410c" />
            {/* Swirled rich saffron yogurt */}
            <ellipse cx="40" cy="46" rx="25" ry="12" fill="#fde047" />
            <path d="M 25 46 Q 40 32 55 46" stroke="#eab308" strokeWidth="4" fill="none" strokeLinecap="round" />
            {/* Saffron threads & nuts */}
            <path d="M 36 40 Q 40 36 44 42" stroke="#dc2626" strokeWidth="1.5" fill="none" />
            <circle cx="32" cy="44" r="1.8" fill="#15803d" />
            <circle cx="48" cy="42" r="1.8" fill="#15803d" />
          </g>
        );

      // 23. CHAM CHAM: Elongated chhena roll coated in white coconut
      case 'cham-cham':
        return (
          <g transform="translate(10, 16)">
            {/* Elongated oval chhena roll */}
            <ellipse cx="40" cy="34" rx="32" ry="18" fill="url(#chamChamGradient)" filter="drop-shadow(0 6px 10px rgba(225, 29, 72, 0.3))" />
            {/* Slit center cream stuffing */}
            <line x1="16" y1="34" x2="64" y2="34" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
            {/* White coconut shred texture */}
            {Array.from({ length: 14 }).map((_, i) => (
              <circle key={i} cx={16 + (i * 8) % 48} cy={24 + (i * 5) % 20} r="1.2" fill="#ffffff" />
            ))}
            <circle cx="40" cy="34" r="2" fill="#15803d" />
          </g>
        );

      // 24. MALPUA: Lacy golden pancake with frilly edges
      case 'malpua':
        return (
          <g>
            {/* Crisp lacy rim pancake */}
            <circle cx="50" cy="50" r="32" fill="url(#kajjikayaGold)" stroke="#d97706" strokeWidth="2" strokeDasharray="4 2" filter="drop-shadow(0 6px 10px rgba(180,83,9,0.35))" />
            <circle cx="50" cy="50" r="24" fill="#fef08a" opacity="0.6" />
            {/* Crisp bubbles */}
            <circle cx="42" cy="42" r="2.5" fill="#b45309" opacity="0.5" />
            <circle cx="58" cy="46" r="2" fill="#b45309" opacity="0.5" />
            {/* Pistachio & fennel seeds */}
            <circle cx="48" cy="48" r="2" fill="#15803d" />
            <path d="M 44 54 Q 50 50 56 54" stroke="#dc2626" strokeWidth="1.5" fill="none" />
          </g>
        );

      // 25. JANTIKALU: Golden spiral murukku with star nozzle ridges
      case 'jantikalu':
        return (
          <g transform="translate(10, 10)">
            {/* Triple spiral crunchy ringlet */}
            <circle cx="40" cy="40" r="28" stroke="#d97706" strokeWidth="6" fill="none" strokeDasharray="6 2" filter="drop-shadow(0 6px 10px rgba(180,83,9,0.4))" />
            <circle cx="40" cy="40" r="18" stroke="#b45309" strokeWidth="6" fill="none" strokeDasharray="5 2" />
            <circle cx="40" cy="40" r="8" stroke="#d97706" strokeWidth="5" fill="none" />
            {/* White sesame seeds */}
            <ellipse cx="36" cy="18" rx="1.5" ry="1" fill="#ffffff" />
            <ellipse cx="58" cy="44" rx="1.5" ry="1" fill="#ffffff" />
            <ellipse cx="32" cy="54" rx="1.5" ry="1" fill="#ffffff" />
          </g>
        );

      // 26. SANNA POOSA: Delicate fine golden vermicelli nest
      case 'sanna-poosa':
        return (
          <g transform="translate(10, 10)">
            <ellipse cx="40" cy="40" rx="34" ry="24" fill="#fef3c7" opacity="0.4" />
            {/* Fine tangled sev strands */}
            {Array.from({ length: 12 }).map((_, i) => (
              <path
                key={i}
                d={`M 14 ${26 + i * 2.5} Q 40 ${18 + ((i * 7) % 36)} 66 ${28 + i * 2}`}
                stroke="#d97706"
                strokeWidth="2"
                fill="none"
              />
            ))}
            {/* Fried curry leaves on top */}
            <path d="M 32 36 Q 42 30 48 38 Q 40 44 32 36 Z" fill="#15803d" />
          </g>
        );

      // 27. SPECIAL MIXTURE: Assorted sev, peanuts, cashews, boondi
      case 'special-mixture':
        return (
          <g transform="translate(10, 10)">
            {/* Crunchy mix bowl */}
            <ellipse cx="40" cy="60" rx="34" ry="12" fill="#78350f" opacity="0.3" />
            {/* Mixture pile */}
            <ellipse cx="40" cy="45" rx="32" ry="20" fill="#f59e0b" filter="drop-shadow(0 6px 10px rgba(180,83,9,0.35))" />
            {/* Scattered boondi pearls & sev */}
            <circle cx="28" cy="38" r="3.5" fill="#dc2626" />
            <circle cx="48" cy="36" r="3.5" fill="#ea580c" />
            <circle cx="36" cy="48" r="3" fill="#dc2626" />
            {/* Whole peanuts */}
            <ellipse cx="44" cy="44" rx="6" ry="3.5" fill="#92400e" transform="rotate(-30 44 44)" />
            <ellipse cx="26" cy="48" rx="5" ry="3" fill="#92400e" transform="rotate(40 26 48)" />
            {/* Fried curry leaf */}
            <path d="M 32 38 Q 40 32 46 40" stroke="#15803d" strokeWidth="2.5" fill="none" />
          </g>
        );

      // 28. RIBBON PAKODI: Flat crunchy gold ribbons
      case 'ribbon-pakodi':
        return (
          <g transform="translate(10, 10)">
            {/* Criss-crossing flat ribbon strips */}
            <path d="M 12 30 Q 38 46 68 28" stroke="#d97706" strokeWidth="8" fill="none" strokeLinecap="round" filter="drop-shadow(0 4px 6px rgba(180,83,9,0.35))" />
            <path d="M 18 52 Q 44 26 64 48" stroke="#b45309" strokeWidth="8" fill="none" strokeLinecap="round" filter="drop-shadow(0 4px 6px rgba(180,83,9,0.35))" />
            <path d="M 24 38 Q 42 54 58 36" stroke="#f59e0b" strokeWidth="7" fill="none" strokeLinecap="round" />
            {/* Cumin seed specks */}
            <circle cx="35" cy="38" r="1.2" fill="#451a03" />
            <circle cx="48" cy="44" r="1.2" fill="#451a03" />
          </g>
        );

      // 29. BANDAR LADDU / SUNNUNDALU: Pounded smooth laddu vs rustic urad dal laddu
      case 'bandar-laddu':
        return (
          <g>
            {/* Ultra-velvety pounded laddu with pure ghee gloss */}
            <circle cx="50" cy="50" r="30" fill="url(#bandarLadduGradient)" filter="drop-shadow(0 6px 12px rgba(69, 10, 10, 0.45))" />
            {/* Pure ghee gleam */}
            <ellipse cx="40" cy="38" rx="12" ry="7" fill="#fef08a" opacity="0.4" transform="rotate(-30 40 38)" />
            {/* Saffron thread & cashew garnish */}
            <path d="M 46 32 Q 52 28 56 34" stroke="#dc2626" strokeWidth="1.5" fill="none" />
            <ellipse cx="44" cy="35" rx="5" ry="3" fill="#fef9c3" stroke="#b45309" strokeWidth="0.8" />
          </g>
        );

      case 'sunnundalu':
        return (
          <g>
            {/* Roasted black/white urad dal rustic laddu */}
            <circle cx="50" cy="50" r="30" fill="url(#sunnundaluGradient)" filter="drop-shadow(0 6px 12px rgba(46, 16, 2, 0.55))" />
            {/* Coarse stone-ground granules */}
            {Array.from({ length: 14 }).map((_, i) => (
              <circle key={i} cx={34 + (i * 7) % 32} cy={34 + (i * 5) % 32} r="1.5" fill="#fef3c7" opacity="0.4" />
            ))}
            <ellipse cx="42" cy="36" rx="9" ry="5" fill="#d97706" opacity="0.4" transform="rotate(-25 42 36)" />
          </g>
        );

      // 30. MOTICHOOR / BESAN / RAVA LADDU
      case 'motichoor-laddu':
        return (
          <g>
            <circle cx="50" cy="50" r="30" fill="url(#motichoorGradient)" filter="drop-shadow(0 6px 10px rgba(180,83,9,0.35))" />
            {/* Millions of tiny golden pearls */}
            {Array.from({ length: 22 }).map((_, i) => {
              const angle = (i * 16) * (Math.PI / 180);
              const dist = 8 + (i % 4) * 6;
              const x = 50 + Math.cos(angle) * dist;
              const y = 50 + Math.sin(angle) * dist;
              return <circle key={i} cx={x} cy={y} r={2.2} fill="#f59e0b" stroke="#d97706" strokeWidth="0.5" />;
            })}
            {/* Magaz / melon seeds */}
            <ellipse cx="44" cy="34" rx="4" ry="2" fill="#ffffff" transform="rotate(-30 44 34)" />
            <ellipse cx="54" cy="38" rx="4" ry="2" fill="#ffffff" transform="rotate(40 54 38)" />
          </g>
        );

      default:
        return (
          <g>
            <circle cx="50" cy="50" r="30" fill="url(#motichoorGradient)" filter="drop-shadow(0 6px 10px rgba(180,83,9,0.35))" />
            <circle cx="44" cy="40" r="4" fill="#fef08a" opacity="0.6" />
            <path d="M 45 35 Q 50 32 55 36" stroke="#dc2626" strokeWidth="1.5" fill="none" />
            <rect x="44" y="38" width="5" height="2" rx="1" fill="#15803d" />
          </g>
        );
    }
  };

  return (
    <div className={`relative flex items-center justify-center ${dimensionClass} ${className}`}>
      <motion.div
        animate={interactive ? { y: [-2, 3, -2] } : {}}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        className="w-full h-full relative flex items-center justify-center"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-sm overflow-visible">
          <defs>
            <radialGradient id="bronzeGradient" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#d97706" />
              <stop offset="45%" stopColor="#92400e" />
              <stop offset="85%" stopColor="#450a0a" />
              <stop offset="100%" stopColor="#2e0505" />
            </radialGradient>

            <radialGradient id="chhenaGradient" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="60%" stopColor="#f8fafc" />
              <stop offset="90%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </radialGradient>

            <linearGradient id="jalebiOrange" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="50%" stopColor="#ea580c" />
              <stop offset="100%" stopColor="#c2410c" />
            </linearGradient>

            <linearGradient id="silverSheen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.95" />
              <stop offset="35%" stopColor="#cbd5e1" stopOpacity="0.8" />
              <stop offset="70%" stopColor="#ffffff" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.85" />
            </linearGradient>

            <radialGradient id="motichoorGradient" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="40%" stopColor="#f59e0b" />
              <stop offset="80%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#b45309" />
            </radialGradient>

            <radialGradient id="bandarLadduGradient" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="45%" stopColor="#d97706" />
              <stop offset="85%" stopColor="#92400e" />
              <stop offset="100%" stopColor="#78350f" />
            </radialGradient>

            <radialGradient id="sunnundaluGradient" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#b45309" />
              <stop offset="50%" stopColor="#78350f" />
              <stop offset="90%" stopColor="#451a03" />
              <stop offset="100%" stopColor="#2e1002" />
            </radialGradient>

            <linearGradient id="mysorePakGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="40%" stopColor="#eab308" />
              <stop offset="80%" stopColor="#ca8a04" />
              <stop offset="100%" stopColor="#854d0e" />
            </linearGradient>

            <radialGradient id="halwaDarkGradient" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#78350f" />
              <stop offset="50%" stopColor="#451a03" />
              <stop offset="90%" stopColor="#260b01" />
              <stop offset="100%" stopColor="#170601" />
            </radialGradient>

            <radialGradient id="ariseluGradient" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#92400e" />
              <stop offset="60%" stopColor="#78350f" />
              <stop offset="90%" stopColor="#451a03" />
              <stop offset="100%" stopColor="#2b0f02" />
            </radialGradient>

            <linearGradient id="kajjikayaGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="40%" stopColor="#fbbf24" />
              <stop offset="85%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>

            <radialGradient id="carrotRedGradient" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#f87171" />
              <stop offset="40%" stopColor="#ef4444" />
              <stop offset="80%" stopColor="#dc2626" />
              <stop offset="100%" stopColor="#991b1b" />
            </radialGradient>

            <radialGradient id="bobbatluGold" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="45%" stopColor="#eab308" />
              <stop offset="85%" stopColor="#ca8a04" />
              <stop offset="100%" stopColor="#a16207" />
            </radialGradient>

            <linearGradient id="doubleKaMeethaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="40%" stopColor="#f59e0b" />
              <stop offset="80%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>

            <radialGradient id="kovaGradient" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor="#fef3c7" />
              <stop offset="85%" stopColor="#fde68a" />
              <stop offset="100%" stopColor="#fcd34d" />
            </radialGradient>

            <radialGradient id="chalimidiGradient" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#fffbeb" />
              <stop offset="85%" stopColor="#fef3c7" />
              <stop offset="100%" stopColor="#fde68a" />
            </radialGradient>

            <linearGradient id="soanPapdiGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="50%" stopColor="#fef08a" />
              <stop offset="100%" stopColor="#fde047" />
            </linearGradient>

            <radialGradient id="chamChamGradient" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#fecdd3" />
              <stop offset="50%" stopColor="#fb7185" />
              <stop offset="90%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#be123c" />
            </radialGradient>
          </defs>

          {renderSweetShape()}
        </svg>
      </motion.div>
    </div>
  );
};
