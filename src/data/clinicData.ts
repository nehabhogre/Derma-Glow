import { GalleryItem, ServiceItem, TestimonialItem } from '../types';

export const CLINIC_INFO = {
  name: 'DERMA GLOW',
  fullName: 'Derma Glow Skin Clinic',
  tagline: 'Healthy Skin, Natural Beauty, Confident You',
  locationShort: 'Baner, Pune',
  addressLine1: 'Office No. 204, 2nd Floor, Baner Business Center',
  addressLine2: 'Baner Road, Pune, Maharashtra, India – 411045',
  addressFull:
    'Office No. 204, 2nd Floor, Baner Business Center, Baner Road, Pune, Maharashtra, India – 411045',
  phoneDisplay: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  whatsappHref: 'https://wa.me/919876543210',
  email: 'info@dermaglowskinclinic.com',
  emailHref: 'mailto:info@dermaglowskinclinic.com',
  mapsHref: 'https://maps.google.com/?q=Baner+Road,+Pune,+Maharashtra+411045',
  hoursWeekday: '10:00 AM – 7:00 PM',
  hoursSunday: 'Closed',
  copyright: '© 2025 Derma Glow Skin Clinic, Baner, Pune. All rights reserved.',
};

export const HERO_MEDIA = {
  homePortrait:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCbmcA-xQzcLBo96dro2WX6p0fuyi6vRKNfE6HtsgT0iA46amSuBquWlKEwNuJ4InSJGxe3zdKCX4e9T37H7fY6sdVF6yBtmSR9hwi7IXMU09Yq9oG41XWdQYM58aD1WnAMVClEpUOrXIL2Nv2WWH7_1gIOAhlcfO95c0KNVfYlhRgpd0uPTZzZtZMIy0edfTczgjYQbcz3IPANV7mkZQzhAKaow0J6WZ5MnW3qrLGO=s0',
  homePortraitAlt:
    'Editorial beauty portrait of a serene South Asian woman with radiant, healthy glowing skin in soft natural morning light.',
  homeClinicIntro:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAlEYZ69IXgWJ2C1iuPhXieY6mlBTWJxmBVH1MtDs9pdRo405xqTbDYNa0E7mjPJZ1TRRugTQY7ivWBhzOcBCwVG9DMYv5WYkC-uiLNChY5WCxNM5jZP4VUqfZH54HU_W7seZ5o-iNG_kJxmKnF3ml0eLJecE1VJl4ZjWi4kPHP-ah42ow-DhSP_6t5N6WjthSCwMwyrQziAsFQimINw2JzPDTKFrxQzaNSgFqpRS3I=s0',
  homeClinicIntroAlt:
    'Minimalist dermatology clinic interior in warm soft beige and sage green tones with natural travertine reception desk.',
  doctorPortrait:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA9RZuMk9N8X_XTA8ayHgAgJAuOnD2YRr8LrcvzLBMmLDKHm66xsHJT4igJyCbXNeYr88ZlDVeSzvO8ynOhFWrhiZGV9TKV9Y5q1otHc42xvGgpVXHbOAc9VlBpf9jl3jMdLBd_nZOD9qKYl9I9sNHH3dHHuS3hhmcCyG_OUZOUeFJ3NqKfbKUMoYxKqZbjjpSlXweT_6aP6F7TqA1stLTW_oW9A6NnqvLhJnX93nfv=s0',
  doctorPortraitAlt:
    'Portrait of Dr. Aditi Sharma, Consultant Dermatologist wearing a tailored ivory medical coat in soft clinic lighting.',
  aboutHero:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDfsnFDDmBwgbiHxlS8wQnbGnfp675nZood27QBIOAUgD8xO8M3RdQdM2sNMtgfY1PsDOCUf2WaNXY6MACApWz0T6aQ93EjTdVkQwxFM1f2NkZgST1-xXnVo6mcMv6foLSIKdzTT5_MPSDS-E9ajMMtC-zVeZka92EqnQduyPHBn4_ATFJyTUNG8L5DsNv3AgzWhdFnNnXQWzEi1nFuS8r5x60zqmdpCCVBKApbAlfW=s0',
  aboutHeroAlt:
    'Serene luxury dermatology clinic interior with limestone walls, travertine reception desk, and diffused daylight.',
  aboutSuite:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDoalID6k2Tg1GHCE2MW4_-_Gx6AZubB1QNu3FbsYbN1sWlVRWpX4kAJ-y65xJlNm4tyGmqJ9bg-uko67BzxfqNaVDo3Uo5NzJI7pXCFto9QoU_po21WJJDYzwW-aAR2rOJ6DYN1GH6K6Q0Mv8tuelaf_JXsiPH31r31xR-3cmVYWDT7m7QZuxfRAFTQ8eeLSH8deMY9gf-taLvLqmqL5W6tFVfs5ZI_On92-2LfI6R=s0',
  aboutSuiteAlt:
    'Tranquil dermatology consultation suite with linen armchairs, travertine side table, and soft morning light.',
  servicesHero:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBpRsqcUJaL1LBRnf8EwC0I0XKwLR8ep5u5amvpm8jVhzBhvfLlZfS1VWlTFexRWRfeZX_YDPxIsMposRBDNhmdaaziBi1v3OEcH5RuzPaw1TDjVo6Fn57jtu_V0q0rd-EGzMO75lvSzotPEYE9CMW106G9XxHg7_1VUEMfJj2jpnXOEmtSenEKEv2YDhu7y57uxIaT2lLtqvxkyuNeiUhWRLwkKqCT7Bk4uCmy3mPZ=s0',
  servicesHeroAlt:
    'Minimalist dermatology treatment suite bathed in warm natural morning light with pale sage green accents.',
  contactMap:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD7kYg8Ll7Y9yYCPc51A0pq0fr1LaT6Oz1ZFjaLGBub4odaHha4S2NITAZqobiRR8zGAoPnspsefnqtznR1sSgxudRtC0uMBN489icG9Dd-Omns8AQzYRZ7FLo9WN54KIX0gZtKHIECfT_hC_ac7aeUmNx7YWGHj8IgGXaZhteiGvgCDfkL5vCRwoBLMwcVOcZh7EUcnWP8eAeeo-VM67_z3eM-FrciLNSxpKCRBDbM=s0',
  contactMapAlt:
    'Editorial map view of Baner Road in Pune, Maharashtra marking Derma Glow Skin Clinic at Baner Business Center.',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'acne',
    number: '01',
    eyebrow: 'Clarity & Balance',
    title: 'Acne & Pimple Treatment',
    shortDescription:
      'Targeted medical therapy to calm active breakouts, balance oil, and prevent scarring.',
    fullDescription:
      "Targeted medical-grade protocols that address active breakouts, regulate excess sebum, and prevent post-inflammatory scarring without stripping your skin's natural barrier.",
    benefits: [
      'Calms active inflammation and reduces bacterial recurrence',
      'Minimizes enlarged pores and refines uneven skin texture',
      'Custom-formulated regimens tailored to hormonal or cystic acne',
    ],
    homeImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA0nU813OZIM5qSiCEyLym8TOdUzhh4wNkT8ZKMi3clAaJI6D46e5ONfVvYK__t8EHBBW9fEhfDu5Bu3oDgDqJLHIvWIie-tPf1H5FpnmPqdXHZ7kwwa7gRoiPrVEpEmGSgYLbMmo17J89symhEm5LMlUyY_VSsgCz1EmXAEO7u5jXYT9cvSsodNA25ZlDpLbSnOaVxmIh48cH7WRSRdR2MWowd9b3l8FsSAYTa0I-D=s0',
    homeImageAlt: 'Woman with calm, clear skin receiving a gentle botanical facial serum application.',
    serviceImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDOxmgt4cjxSwjWk7aVl2exsWedLaVC0Hj76Le6UAF8dI3-h1ahUHHasvFTskkxaw1KowzruanZPfZiGyx3XeloEIWzG8fFT1YvHU_lwMru7aLgd6p3Rj-OnCGkTfigYFXpTx1OFFj9A84C0cM65Ql9Oe5QOyRVlxIpFi5Kqie3edqPCrU9L8UY4MWDazCXHAD6-LXBO_wW9fm3Hv1Ie_X_bKFf-SB5J3REhGYYOonV=s0',
    serviceImageAlt: 'Close-up beauty portrait showcasing calm, clear, healthy skin texture.',
    bookingValue: 'Acne & Pimple Treatment',
  },
  {
    id: 'pigmentation',
    number: '02',
    eyebrow: 'Luminous Tone',
    title: 'Pigmentation Treatment',
    shortDescription:
      'Precision brightening protocols for melasma, sun spots, and uneven skin tone.',
    fullDescription:
      'Precision light-based and topical therapies designed to fade melasma, sunspots, and uneven skin tone, restoring a luminous, uniform complexion.',
    benefits: [
      'Safely breaks down stubborn melanin clusters and dark patches',
      'Brightens dullness caused by UV exposure and aging',
      'Dermatologist-calibrated for Indian skin tones with minimal downtime',
    ],
    homeImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBccYmzL62iVZcTnP8lchCJUnYy5GoDBoOfcskn88AJ6ywumvrU-GBq6AJnW5zcFPTKURnqk25HtoAtjFnq0AKgPXbyubt70YGojcdwMX9vOf8c0IqGc-Yu7AHA2X5b06_T5GRh0u0w7_xS66-xcceVIMMstgA8iCuq5RSCsVz_AZZ_sJzkfdN4iqOJKvduoNC79Px3WTlwWejllPowOE2nSY7Nuf213pSyfnCLa7IF=s0',
    homeImageAlt: 'Luminous beauty portrait focusing on even-toned, radiant skin in golden light.',
    serviceImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDBMquOBpO038ymZnIM81c3mQ-dcgueD1nXXCjkbF6Y4vzQB1dWgWurRQ3DuN_-uWCRgfrYCH_DywUuXeXTf4pAXt8qE_2vlDXFNPqrwR5ohYRdIbq6rRaVXUf50pF0FqBsj0hXErdNis5QwHYmTnmqjHLKqvq2f4IZu76ROmYViIoVzg_3t4vyKYqSeVXRNZVx8HrqoU7d6IeUE-z12_9_HW7E-1f4fMD0dob11RXn=s0',
    serviceImageAlt: 'Woman with radiant, even-toned complexion bathed in warm golden-hour sunlight.',
    bookingValue: 'Pigmentation Treatment',
  },
  {
    id: 'laser',
    number: '03',
    eyebrow: 'Effortless Smoothness',
    title: 'Laser Hair Removal',
    shortDescription:
      'Painless, US-FDA approved diode laser sessions for silky, hair-free skin.',
    fullDescription:
      'USFDA-approved triple-wavelength laser technology that delivers virtually painless, long-lasting hair reduction with integrated cooling comfort.',
    benefits: [
      'Safe and effective across all skin tones and hair textures',
      'Eliminates ingrown hairs, razor burns, and waxing irritation',
      'Sapphire contact cooling ensures a comfortable, swift session',
    ],
    homeImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCybWeulEakTliNsIKLAn5GgwHDk_2aptRhV_F5knhN7RHwjdYKarB1QxstHnXL5n-UKtwizqNSfqEC5DMDEwvy5cmb6ovsQ9U8_L__dxyFu4KNZVoAmt9Rh0Ec5G7LjRs9hWK_QuGuwoz2uOU55giInW5Uj_oMphptfIysg0mqWqRdmFUKS473wKAi-WaPibp0lN6ajExBu0AbS5o1Lz0V9rpXN1-JWGbB1-U0Vp6R=s0',
    homeImageAlt: 'Aesthetic dermatology treatment room with laser handpiece beside cream linen towels.',
    serviceImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA03kysaatH44C89Oo-pDHAVsdILMaQ3aO_z9PuDjMx3mmmtukEwamM95qD8Ki-AkurhA5csd-x9Ocf20u9o3J4XXOhKJgpstzfTrCb2Yvu6_T_-1fxDWR0LJUHEPq_9j7aA12wUIbNhQuaxgVXljh-0CZBpZ1OE3brUXA-Gw3jBvMeprdfkMoRAFxj1d30gxtoqZm08krgREy_7YPb6W2D_cf971ZLGRAADTMSKMxp=s0',
    serviceImageAlt: 'Modern dermatology laser treatment room with warm beige walls and sage accents.',
    bookingValue: 'Laser Hair Removal',
  },
  {
    id: 'anti-aging',
    number: '04',
    eyebrow: 'Timeless Vitality',
    title: 'Anti-Aging Treatment',
    shortDescription:
      'Collagen-stimulating therapies to soften fine lines and restore natural firmness.',
    fullDescription:
      'Subtle, natural-looking rejuvenation combining collagen-stimulating therapies, dermal fillers, and skin boosters to restore youthful firmness and contour.',
    benefits: [
      'Softens fine lines and expression wrinkles while preserving natural movement',
      'Stimulates deep collagen and elastin remodeling',
      'Lifts and hydrates sagging contours for a refreshed appearance',
    ],
    homeImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBd1VUJwfZkvpj2WvBJzfG63vYkuk60sXXJCwD5iVX2aSvYPWMLO0E1TFof2xHMrSir15sCBJywkqI0zsrRB0Tvs5Ak_qCBS9H1NQxZThuyp9yrTIg4x1irQTe8PVJsAYtcqZt01L5BL7n_TPpmlmZga_jVRfsvsFrBB6OP4eTOQXCLRBl8bYcnxB2wG6VnOme6lzoNlukgEoHMgICqnXSTMBB3P9CfVDS9bV4E7L1m=s0',
    homeImageAlt: 'Graceful woman in her forties with supple, youthful glowing skin in warm daylight.',
    serviceImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBEghotFNdMXOAiE1Qmcy9IOoPFBYSs85MT5nFsH0srXFuc5q2LULb5lLfAqA19IvbJBBh7agFbc3kgOXbUlJIImdn22PBGB9R4zeEawK1plqdsQ0aigq8wF-O2TXSyD0UvlgJC8G3wWLCqy8GodDfjJoVCuejCL18wEnYA1Ol6V64DVeiigjy_qRtEwRoVVYFAkpoGLN_3-KcSmvc3eRhQui9-p1c4xfaBKzCXeP6C=s0',
    serviceImageAlt: 'Poised woman with hydrated, youthful skin in serene restorative lighting.',
    bookingValue: 'Anti-Aging Treatment',
  },
  {
    id: 'hair-fall',
    number: '05',
    eyebrow: 'Follicular Renewal',
    title: 'Hair Fall Treatment',
    shortDescription:
      'PRP, GFC, and medical scalp restoration to strengthen follicles and boost density.',
    fullDescription:
      'Evidence-based trichology solutions including GFC, PRP therapy, and targeted scalp mesotherapy to awaken dormant follicles and strengthen hair density.',
    benefits: [
      'Significantly reduces shedding and strengthens hair roots',
      'Promotes thicker, healthier regrowth in thinning areas',
      'Addresses root causes from nutritional deficits to pattern hair loss',
    ],
    homeImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAz81SWOij77PX2CQr6Vp_alpvye1VplNG_kAPHDAbE9y5iQF5ZIi5BGG7VGMVpC6Tmu06C17AmuqH5pLsmkylOO6RvKjg69RbSbwc6a9ig4o1CcUr8eOMewdYGuYBvs7GnOaGrcoTRXRvhfvPqr5io2XBKvvPeWTHQ_FSEZXJaxCjFV5ER-qBs6IrQf0zINaBW7A9qpfIr1Se05fWCbmIJaREFb4EcL77kBaHOExKC=s0',
    homeImageAlt: 'Editorial beauty photograph showcasing thick, healthy, lustrous dark hair.',
    serviceImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDwwWfgBzaZ1hUrOORs-au7TMR-Ztq6HjxwZAllIeXQPxPIuFNgV3BDp_o72NgzwTBsqFcRBzvmjPtMMXfTCjGIex3RtMPl6-lx2USI5rlglGeYxQzQTKFp3OvHhRG5m2KW56afZNck2DppHSAMWSIwUkRhocies2plD3w3pxgEk50cBnUesDmNN8c_udDfZ-JgBy7N8_VjlEpl2Pm3QWKgYh1yxE2Ep-02ZYLwPhYm=s0',
    serviceImageAlt: 'Healthy, lustrous hair in soft warm light symbolizing clinical hair restoration.',
    bookingValue: 'Hair Fall Treatment',
  },
  {
    id: 'rejuvenation',
    number: '06',
    eyebrow: 'Cellular Radiance',
    title: 'Skin Rejuvenation',
    shortDescription:
      'Revitalizing laser toning and microneedling for refined texture and luminosity.',
    fullDescription:
      'Restorative microneedling, laser toning, and bio-remodeling treatments that revitalize fatigued skin from within for lasting smoothness and glow.',
    benefits: [
      'Accelerates cellular turnover for fresher, smoother skin',
      'Improves skin elasticity, bounce, and overall vitality',
      'Ideal for dull, stressed, or environmentally damaged skin',
    ],
    homeImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC1Qa-84nka6uHThdPs1JxoQ9xE_FHLZU10biSd6-GCE41dyNzSq3hI4aPLqDdjygsmw2HfT-H00F_SHPZZroyp-BcTLR2-CyHCc5OlF8CDpETmIMel65TtGOVPx57_9rGwVVn7vYuwCEAppWn9znc0i6yWjY1OnQiX_Y_9IHOFa-fRKfa62_V3bxvRrOadAYbEaq-CgVQwPcuFQ3TW_OJtwiJ9AdEl6sAMrjD1FlGN=s0',
    homeImageAlt: 'Woman resting comfortably during a gentle LED light therapy glow session.',
    serviceImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBIqiX62A5JbZYl1lEfHCkOeBDDW23EU19NB6XAdmIWMFK_LB3we5cBa9yuy_ml3Bz3ASdoYTBlPfmc-ZSq2c2qxMIrtdVvl9n00KKdYF7mavGBf6HjGLmmdfB3u-06PhMHAFWKwyNwddLjb794R2FsgtlTny7CXSrhQO6UjLX3bhjSpSgc4DVPjcIwS_dQ-PbVpXqFd_J6B0CXJoVazoQHhLN41QN31XKg2YILqCRf=s0',
    serviceImageAlt: 'Minimalist skincare flatlay with glass serum droppers, linen, and smooth natural stones.',
    bookingValue: 'Skin Rejuvenation',
  },
  {
    id: 'peels',
    number: '07',
    eyebrow: 'Gentle Resurfacing',
    title: 'Chemical Peels',
    shortDescription:
      'Gentle, dermatologist-formulated exfoliation to reveal fresh, radiant skin.',
    fullDescription:
      'Bespoke botanical and medical-grade exfoliating peels that gently dissolve dead surface cells to reveal brighter, clearer, and more refined skin.',
    benefits: [
      'Unclogs congested pores and smooths rough patches',
      'Fades superficial acne marks and sun-induced dullness',
      'Customizable strengths from zero-downtime party peels to deep renewal',
    ],
    homeImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBLoZGDHvBMSy7a0KfIL5pYeSdtoCOF7Qok2PH95XK3nOfbyXirSAUd19vedEobXuWQFH8KspXCy2MoGYZNYHKpX1629xtJWQCo8fVYtTQzw1-qhwqRKSzg-znVpDE_HwptA3hC91sl6FFf4yBgYuRoPqQIzNlnwEq_6GhReuwPlu7vE-W78UuYRFvEn9WczwBvbW2rmy9hLpnD50C_21YGgxT9wopsTVpUoTlsJgYe=s0',
    homeImageAlt: 'Amber glass apothecary bottles, botanical extracts, and a soft fan brush on travertine stone.',
    serviceImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAd-oM6WQs5G-sVTUyXJH0whoahiU3UWet7_nmyE2MTeoVE4BPsBsuwJbpcxoI0AILzi0Uy05GK7lFLiEawB7L4h_pF2Ybhx5ckfR5Xvt__nQiUWIsdpUQCrLtPJtQOxkLjwH5ibH0M8eSM3-RjNvwdMnyk4ZE4Z7tz5l6OnUH50iGa6KsFbGOfKbeJiWSlNsDKp_AM-ecjPI-_PFm3dvzLWeBYM9W0aeV5u8u0ESWp=s0',
    serviceImageAlt: 'Dermatologist gently applying a soothing clinical peel solution with a fan brush.',
    bookingValue: 'Chemical Peels',
  },
  {
    id: 'hydrafacial',
    number: '08',
    eyebrow: 'Deep Hydration',
    title: 'HydraFacial Treatment',
    shortDescription:
      'Multi-step vortex cleansing, extraction, and intense hydration with zero downtime.',
    fullDescription:
      'A multi-step vortex-fusion facial that simultaneously cleanses, exfoliates, extracts impurities, and saturates your skin with nourishing antioxidants and hyaluronic acid.',
    benefits: [
      'Instant, visible dewy glow with zero redness or recovery time',
      'Painlessly extracts blackheads and congestion',
      'Deeply plumps and hydrates all skin types before special occasions',
    ],
    homeImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAMjmAIqghVoGn4MiF0RQPK2Gx5P99xR2jmvm2SdKrd1M3st0aE4UtTWK1OcAHHcLJuF6OIM0ZV-Pk0l6R0xDDfkMAF-ogi82_KNMk_gE61rh26Yl9iCwou1R5ssWJG-ym9L4BdiiMpl4hN7mdEXIm0_g8MIIc0Y4FPheSm8au_hEchAnC88ywvh976S-zg6BnEAV1tsrTonPmVDIC-Y7dmYVzDXR-qOAVeo7AXFc9a=s0',
    homeImageAlt: 'Close-up photograph of dewy, deeply hydrated glowing skin with delicate water droplets.',
    serviceImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDzSLlFmyecs-yBR-8LJHUR2IZWnF-m8tAr-K1rF3WGAc0v8hSxMOzPEvT97OLZBrWoRAubPYCOyDAY49Fqw9jXQdjF9Ln6aXTLnAw_Po4pT1m_Pcl3m0-z3jvJg0xx-uBM4LpaOTbTlbrtLEovHM65I3ZeDd-zMqKMV1M9aKcMlmQlaEuwZ8bvuCM29xYR0qByhiio5ogEniSd3jP5BsQhrQU4Lvh-R7K-h7Vgd5W3=s0',
    serviceImageAlt: 'Woman relaxing peacefully during a luxury HydraFacial treatment.',
    bookingValue: 'HydraFacial Treatment',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'sneha',
    quote:
      'Dr. Aditi transformed my skin after years of struggling with stubborn acne. The clinic feels so peaceful, and she explained every step with genuine care.',
    author: 'Sneha Kulkarni',
    role: 'Acne & Skin Rejuvenation Patient',
    rating: 5,
  },
  {
    id: 'rohan',
    quote:
      'My HydraFacial and pigmentation sessions at Derma Glow gave me the healthiest glow I have ever had. Zero pushy sales—just honest medical advice.',
    author: 'Rohan Deshmukh',
    role: 'HydraFacial & Pigmentation Patient',
    rating: 5,
  },
  {
    id: 'meera',
    quote:
      'The laser hair removal and hair fall PRP treatments were completely comfortable and effective. Truly the finest dermatology clinic in Baner.',
    author: 'Meera Joshi',
    role: 'Laser & Hair Care Patient',
    rating: 5,
  },
];

export const ABOUT_VALUES = [
  {
    title: 'Professional Excellence',
    description:
      'Board-certified expertise and continuous clinical refinement ensure the highest standard of dermatological care.',
    icon: 'award',
    span: 'lg:col-span-2',
  },
  {
    title: 'Patient Trust',
    description:
      'Honest assessments, realistic expectations, and transparent communication form the foundation of every relationship.',
    icon: 'shield-check',
    span: 'lg:col-span-2',
  },
  {
    title: 'Personalized Care',
    description:
      'Bespoke regimens crafted for your unique skin type, concerns, and pace of recovery.',
    icon: 'heart',
    span: 'lg:col-span-2',
  },
  {
    title: 'Innovation',
    description:
      'Embracing clinically proven, next-generation aesthetic technologies that deliver noticeable results with minimal downtime.',
    icon: 'sparkles',
    span: 'lg:col-span-3',
  },
  {
    title: 'Comfort and Safety',
    description:
      'Strict medical-grade sterilization paired with a tranquil, unhurried environment designed to put you completely at ease.',
    icon: 'shield',
    span: 'lg:col-span-3',
  },
] as const;

export const CLINIC_SPACES = [
  {
    title: 'Serene Reception',
    description:
      'A warm, unhurried welcome with herbal infusions and a calm lounge atmosphere.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAc8jlstRmJ3pFthrHNfHVVtEmz_19-uJyLkonTR4Yaefs7oo91x0tPKp9WeQ_8f4baZNxcnxIGBlZTAt4PlaLjTLbpFE6K1u_4ZnXEzCJoop24fSDO1xMSzwZeUNmwdV6NdWH5NLtGKKks7-YxCsOTSOJX82DNMXov6jCxHd4LCOJxs2qSCD87ei2bEj3qnqKbdS9LaPLRa2v0p5sxEXh_mlSPl-WGIceqEFJB9qW2=s0',
    alt: 'Minimalist clinic reception lounge with curved bouclé seating and warm plaster walls.',
  },
  {
    title: 'Consultation Suites',
    description:
      'Private spaces for in-depth skin analysis and thoughtful, one-on-one discussions.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBNVJ1wtYi6ExbLpx-IhmWPplyTRwZeMNrpceR8dYkyIOWCUMHssJTRmYuLpF5HLH2fyIrL5ldK79hKF1VDcjMGwcWMOmfNhSKl8qsDtTGms4Gg07k4DpvvqSTYPP6A-gi2o3USM2Fi9WR5dacIlTlsQMVil4bn7v7q4x51ypATrmMOwCtTnHHVA53CWZpfk2ZkPGtzyMasK0CAv25qvBcjI8ysQJu72kENFKdoazub=s0',
    alt: 'Private dermatology consultation room with wooden desk and natural daylight.',
  },
  {
    title: 'Treatment Rooms',
    description:
      'Equipped with advanced dermatological technology in a soothing, spa-like setting.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCpTlJUpUWij-rqhW5WxtSzRLGphX2KtWlw7Vhc7nePryCWmtoGQpIEU-uvB_jgkqpEHaMsUALNJio6VIclKMwj2cSvjkJKU4IZf4OOXom-QuNHV2ip3RFdWdqX5GPgq5E-RsWlG-ADyNOPfkj3IZ9FpVJrdnL6JdVfkvXJ_97RRWKqJb7ZVRYblIy58dOxzFOxSyZ9ZAZo3FSdJgdUY-chY6jmFfhr0Ch-Ik12H7th=s0',
    alt: 'Aesthetic dermatology treatment room with cream treatment bed and minimalist cabinetry.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'interior',
    category: 'clinic',
    categoryLabel: 'Clinic',
    title: 'Modern Dermatology Clinic Interior',
    subtitle: 'Serene architectural lines, warm travertine stone, and diffused natural daylight.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBujtQbMIg_D-sD-le3k4uKIhP-MbIKln-dDc9cOvZiXOJjRAf1ywqtmot58T3jl6c8vgqHYACwk6dAJys-duL3wphNcAjPnQbp-AkLmwYMNxLygHlyjws355wMcY3E73fIx0jZYAaFDhc4CFZP3vibvOsCtIwvnDvOHAryjCJzQGUn5EDGAkqxi0AymSWaWVGi6rjwcYOI2MdMq8aW57HdyuhW6tQwsmCweSxl4Cso=s0',
    alt: 'Modern dermatology clinic interior featuring warm beige travertine walls and sage seating.',
    heightClass: 'aspect-[4/3]',
  },
  {
    id: 'consultation-suite',
    category: 'consultation',
    categoryLabel: 'Consultation',
    title: 'Doctor Consultation Suite',
    subtitle: 'Private, unhurried skin assessments tailored to individual dermatological goals.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDP_7zVaVcTEseSMP5lFt_KNJgZ1mcuD88v0L9ceBu3sRJBePLkRA3w5QwsXrEnkDvtn29L2kW8hOiiaTHwbKiFInt2JBnN949xvq3zoDQWwasdcZg3EaELI-Mz1DOzylcFmT6LxCA5fV34UYZGtW2bKrOimHDj4G26ziRjuEPBBsP55DCxY0J8u44DHgfuYv_sdgG_VGnA5DjvBc8SS7LVxj5RlBjeOiTufVR5ZEKv=s0',
    alt: 'Dermatologist conducting a warm, attentive skin consultation in a private suite.',
    heightClass: 'aspect-[16/10]',
  },
  {
    id: 'treatment-room',
    category: 'treatments',
    categoryLabel: 'Treatments',
    title: 'Skin Treatment Room',
    subtitle: 'Bespoke facial and aesthetic suites designed for restorative comfort.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCGKX9jyCxfYGo_29ZbQsFJORmgegNsmnxkp3cPZLgo9pru1R8vH26nJEncRCP8FbusixO80HV-0eivj3T4mGHmoOJJhnNAiX345DYLeF4dOm6XvKiWJqh5rMpa1gZKOryyMRlxrog5qHVelYSEiheokx5yVZTYVF_pyvBnh_G3MS3HY92efi60fJXHA5z4ar_jo5qbDTygnH7N26Yu9WAOPFChIfqkv_qjLMrSpLSU=s0',
    alt: 'Tranquil luxury skin treatment room draped in crisp organic linen.',
    heightClass: 'aspect-[3/4]',
  },
  {
    id: 'laser-equipment',
    category: 'technology',
    categoryLabel: 'Technology',
    title: 'Advanced Laser Treatment Equipment',
    subtitle: 'Medical-grade precision systems for targeted rejuvenation and clarity.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB6nkojf-o2RD89BIVsS55dVWeWOsksAsKKbNmvn-FZNdoT7gCP5kJwVaRSJFP8kIYsAdMyz7SJBvE0P00M27aZ4a-sOeMsST-Zo3aVxuo0Lb6W46ZRmp-WoiYj_atoalx1kw63gL73niekUmK-IAJPoAmhvCbr90pws-ZNX_-v3RteadipplsJbW6375G5iocNqtydoJzFpj0_PW1RZNAGUjehIeWGbQ5XJn2P42rn=s0',
    alt: 'Precision dermatological laser equipment in matte white and champagne gold.',
    heightClass: 'aspect-[4/3]',
  },
  {
    id: 'skincare-rituals',
    category: 'treatments',
    categoryLabel: 'Treatments',
    title: 'Skincare Treatment Rituals',
    subtitle: 'Clinical-grade serums and gentle restorative facial protocols.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDj09086-OGJ3OBMpgKwiNYrf6FDduQraD-F7CB1stpHjfJCKJdQmkC6u1Cqs9ZycE9vQzrRBrKGpYZJe4dFLicZKew6mQGE_KutAq4zrUQ_HbCpw62Hs4wFM1DHoD89NaEL8oQagMwl77Yw8rCJe76lNc_zieVbqetInFbLONZaa4H2-X6IjgUBqlWBXaWrKVs_f9GZ4SMNQEND7EvDkXpr2Wyry3Y56piRmTZFtMY=s0',
    alt: 'Specialist gently applying a hydrating serum during a skincare treatment.',
    heightClass: 'aspect-[4/3]',
  },
  {
    id: 'reception-area',
    category: 'clinic',
    categoryLabel: 'Clinic',
    title: 'Clinic Reception Area',
    subtitle: 'A welcoming lounge crafted with organic textures and quiet elegance.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuABm4Upb1U8AF6ZVnH6Oj6q1Mt7OepW3tRyoF2A6_IA2lmvjZWc0NB7tONnBMF76bHeMuEgXyPGhu66wFp0ndNSKuw4y31K4Ha-Q6dgiIq09XWmFSL8HGvEdeK_ABLauOkcwqK5iF8xtraHAqYx4GTfc9E2odB_8BXOvX2N2FC_c2fAYVi7tkyJUTPXRkcux9zkQIDMOSfP7FSJNz9lIi8wnI3VelqlHhE8pe2NfXa3=s0',
    alt: 'Sculpted travertine reception desk and warm oak shelving with curated apothecary bottles.',
    heightClass: 'aspect-[16/10]',
  },
];

export const TREATMENT_OPTIONS = [
  'Acne & Pimple Treatment',
  'Pigmentation Treatment',
  'Laser Hair Removal',
  'Anti-Aging Treatment',
  'Hair Fall Treatment',
  'Skin Rejuvenation',
  'Chemical Peels',
  'HydraFacial Treatment',
  'General Dermatology Consultation',
];

export const TIME_SLOTS = [
  'Morning (10:00 AM – 1:00 PM)',
  'Afternoon (2:00 PM – 5:00 PM)',
  'Evening (5:00 PM – 7:00 PM)',
];
