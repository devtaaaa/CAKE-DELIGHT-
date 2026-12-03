"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Check,
  ShoppingBag,
  MessageCircle,
  Sparkles,
  Upload,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";
import { CakeProduct, calculateCakePrice } from "@/data/products";
import { flavours, getFlavourById } from "@/data/flavours";
import { formatINR, pricingConfig, TierOption, WeightOption } from "@/data/pricing";
import { occasions } from "@/data/occasions";
import { siteConfig } from "@/data/siteConfig";
import { useCart } from "@/context/CartContext";
import { buildWhatsAppOrderUrl, CartItem } from "@/lib/whatsapp";

interface ProductCustomizerProps {
  product: CakeProduct;
}

const ALL_WEIGHTS: WeightOption[] = [1, 2, 3, 4, 5];
const ALL_TIERS: TierOption[] = ["Single Tier", "Two Tier", "Three Tier"];

export function ProductCustomizer({ product }: ProductCustomizerProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editCartId = searchParams.get("edit");

  const {
    addItem,
    updateItem,
    getCartItemById,
    delivery,
    updateDelivery,
  } = useCart();

  const [activeImage, setActiveImage] = useState(product.image);
  const [weight, setWeight] = useState<WeightOption>(product.availableWeights[0] ?? 1);
  const [tier, setTier] = useState<TierOption>(product.defaultTier);
  const [flavourId, setFlavourId] = useState<string>(product.defaultFlavourId);
  const [occasion, setOccasion] = useState<string>(
    occasions.find((o) => o.id === product.occasions[0])?.title ?? "Birthday Celebration"
  );
  const [cakeMessage, setCakeMessage] = useState("");
  const [cakeName, setCakeName] = useState("");
  const [cakeColour, setCakeColour] = useState(pricingConfig.cakeColours[0].label);
  const [decorationStyleId, setDecorationStyleId] = useState(
    pricingConfig.decorationStyleFees[0].id
  );
  const [cakeTheme, setCakeTheme] = useState(pricingConfig.cakeThemes[0]);
  const [photoReferenceName, setPhotoReferenceName] = useState("");
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState("");
  const [customTopper, setCustomTopper] = useState(false);
  const [birthdayCandles, setBirthdayCandles] = useState(false);
  const [cakeKnife, setCakeKnife] = useState(false);
  const [extraDecoration, setExtraDecoration] = useState(false);
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [quantity, setQuantity] = useState(1);

  // Hydrate form if editing an existing cart item
  useEffect(() => {
    if (!editCartId) return;
    const existing = getCartItemById(editCartId);
    if (!existing || existing.productId !== product.id) return;
    const c = existing.customization;
    setWeight(c.weight);
    setTier(c.tier);
    setFlavourId(c.flavourId);
    setOccasion(c.occasion);
    setCakeMessage(c.cakeMessage);
    setCakeName(c.cakeName);
    setCakeColour(c.cakeColour);
    setDecorationStyleId(c.decorationStyleId);
    setCakeTheme(c.cakeTheme);
    setPhotoReferenceName(c.photoReferenceName);
    setCustomTopper(c.customTopper);
    setBirthdayCandles(c.birthdayCandles);
    setCakeKnife(c.cakeKnife);
    setExtraDecoration(c.extraDecoration);
    setSpecialInstructions(c.specialInstructions);
    setQuantity(existing.quantity);
  }, [editCartId, getCartItemById, product.id]);

  const selectableFlavours = useMemo(() => {
    return flavours.filter((f) => product.availableFlavourIds.includes(f.id));
  }, [product.availableFlavourIds]);

  const selectedFlavour = getFlavourById(flavourId) ?? selectableFlavours[0];
  const selectedDeco =
    pricingConfig.decorationStyleFees.find((d) => d.id === decorationStyleId) ??
    pricingConfig.decorationStyleFees[0];

  const breakdown = useMemo(() => {
    return calculateCakePrice({
      basePrice1Lb: product.basePrice1Lb,
      weight,
      tier,
      flavourId,
      decorationStyleId,
      customTopper,
      birthdayCandles,
      cakeKnife,
      extraDecoration,
    });
  }, [
    product.basePrice1Lb,
    weight,
    tier,
    flavourId,
    decorationStyleId,
    customTopper,
    birthdayCandles,
    cakeKnife,
    extraDecoration,
  ]);

  const totalLinePrice = breakdown.unitTotal * quantity;

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoReferenceName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setPhotoPreviewUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const buildPayload = (): Omit<CartItem, "cartItemId"> => ({
    productId: product.id,
    slug: product.slug,
    productName: product.name,
    image: product.image,
    quantity,
    unitPrice: breakdown.unitTotal,
    customization: {
      flavourId,
      flavourName: selectedFlavour?.name ?? "Signature Flavour",
      weight,
      tier,
      occasion,
      cakeMessage,
      cakeName,
      cakeColour,
      decorationStyleId,
      decorationStyleLabel: selectedDeco.label,
      cakeTheme,
      photoReferenceName,
      customTopper,
      birthdayCandles,
      cakeKnife,
      extraDecoration,
      specialInstructions,
    },
  });

  const handleSaveToCart = () => {
    const payload = buildPayload();
    if (editCartId && getCartItemById(editCartId)) {
      updateItem(editCartId, payload);
      router.push("/cart");
    } else {
      addItem(payload);
    }
  };

  const directWhatsAppUrl = buildWhatsAppOrderUrl(
    [
      {
        cartItemId: "direct-preview",
        ...buildPayload(),
      },
    ],
    delivery
  );

  return (
    <div className="bg-[#FFF8F0] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-xs text-[#3B2118]/70">
          <Link href="/shop" className="inline-flex items-center gap-1 hover:text-[#24140F]">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Shop
          </Link>
          <span>/</span>
          <span className="text-[#24140F] font-medium truncate">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT: Gallery + Product Overview + Live Summary Sticky on Desktop */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <div className="overflow-hidden rounded-[2rem] bg-white border border-[#3B2118]/10 shadow-luxury">
              <img
                src={activeImage}
                alt={product.name}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            {product.galleryImages.length > 1 && (
              <div className="flex gap-3">
                {product.galleryImages.map((img) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    className={`overflow-hidden rounded-2xl border-2 transition-all cursor-pointer ${
                      activeImage === img
                        ? "border-[#3B2118] shadow-sm"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" className="h-16 w-20 object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Live Order Summary Card */}
            <div className="rounded-3xl bg-white p-6 border border-[#3B2118]/12 shadow-luxury space-y-4">
              <div className="flex items-center justify-between border-b border-[#3B2118]/10 pb-3">
                <h2 className="font-serif text-2xl font-bold text-[#24140F]">Live Order Summary</h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F5D9D5]/60 px-2.5 py-1 text-[10px] font-semibold text-[#24140F]">
                  <ShieldCheck className="h-3 w-3 text-[#B6843B]" /> 100% Eggless
                </span>
              </div>

              <dl className="space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between gap-2">
                  <dt className="text-[#3B2118]/70">Weight &amp; Tiers</dt>
                  <dd className="font-semibold text-[#24140F] text-right">
                    {weight} LB • {tier}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#3B2118]/70">Flavour</dt>
                  <dd className="font-semibold text-[#24140F] text-right">
                    {selectedFlavour?.name}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#3B2118]/70">Occasion</dt>
                  <dd className="font-semibold text-[#24140F] text-right">{occasion}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#3B2118]/70">Finish &amp; Colour</dt>
                  <dd className="font-semibold text-[#24140F] text-right">
                    {cakeColour} • {selectedDeco.label}
                  </dd>
                </div>
                {cakeMessage && (
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#3B2118]/70">Cake Message</dt>
                    <dd className="italic text-[#24140F] text-right">“{cakeMessage}”</dd>
                  </div>
                )}
              </dl>

              {/* Price Breakdown */}
              <div className="border-t border-[#3B2118]/10 pt-3 space-y-1.5 text-xs text-[#3B2118]/75">
                <div className="flex justify-between">
                  <span>Base cake ({weight} LB)</span>
                  <span>{formatINR(breakdown.baseForWeight)}</span>
                </div>
                {breakdown.flavourTotal > 0 && (
                  <div className="flex justify-between">
                    <span>Flavour selection ({selectedFlavour?.name})</span>
                    <span>+{formatINR(breakdown.flavourTotal)}</span>
                  </div>
                )}
                {breakdown.tierSurcharge > 0 && (
                  <div className="flex justify-between">
                    <span>Tier crafting ({tier})</span>
                    <span>+{formatINR(breakdown.tierSurcharge)}</span>
                  </div>
                )}
                {breakdown.decorationFee > 0 && (
                  <div className="flex justify-between">
                    <span>Decoration style</span>
                    <span>+{formatINR(breakdown.decorationFee)}</span>
                  </div>
                )}
                {breakdown.addonsTotal > 0 && (
                  <div className="flex justify-between">
                    <span>Selected add-ons</span>
                    <span>+{formatINR(breakdown.addonsTotal)}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-[#3B2118]/15 pt-3 flex items-center justify-between">
                <div>
                  <span className="block text-[11px] text-[#3B2118]/65">
                    Estimated Total ({quantity} × {formatINR(breakdown.unitTotal)})
                  </span>
                  <span className="font-serif text-3xl font-bold text-[#24140F]">
                    {formatINR(totalLinePrice)}
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-[#3B2118]/20 px-3 py-1 bg-[#FFF8F0]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-1.5 text-base font-bold text-[#3B2118]"
                    aria-label="Decrease cake quantity"
                  >
                    −
                  </button>
                  <span className="text-sm font-semibold min-w-4 text-center">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-1.5 text-base font-bold text-[#3B2118]"
                    aria-label="Increase cake quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleSaveToCart}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#3B2118] px-6 py-3.5 text-sm font-semibold text-[#FFF8F0] hover:bg-[#24140F] shadow-md transition-colors cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4 text-[#D5A45B]" />
                  {editCartId ? "Update Cake in Cart" : "Add Customized Cake to Cart"}
                </button>

                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-[#3B2118]/25 bg-[#FFF8F0] px-6 py-3 text-xs font-semibold text-[#24140F] hover:border-[#D5A45B] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#D5A45B]" />
                  Quick Order This Cake on WhatsApp
                </a>
              </div>

              <p className="text-[11px] text-[#3B2118]/65 leading-relaxed">
                {pricingConfig.isPlaceholderNotice}
              </p>
            </div>
          </div>

          {/* RIGHT: Full Step-by-Step Customization Form */}
          <div className="lg:col-span-7 space-y-6">
            {/* Title & Description */}
            <div className="rounded-3xl bg-white p-6 sm:p-8 border border-[#3B2118]/10">
              <div className="flex flex-wrap gap-2 mb-3">
                {product.tags.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1 rounded-full bg-[#FFF8F0] px-3 py-1 text-[11px] font-semibold text-[#3B2118] border border-[#3B2118]/10"
                  >
                    <Sparkles className="h-3 w-3 text-[#D5A45B]" />
                    {t}
                  </span>
                ))}
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#24140F]">
                {product.name}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#3B2118]/80 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* A. Cake Weight */}
            <section className="rounded-3xl bg-white p-6 border border-[#3B2118]/10 space-y-3">
              <h2 className="font-serif text-2xl font-bold text-[#24140F]">
                A. Select Cake Weight
              </h2>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                {ALL_WEIGHTS.map((w) => {
                  const enabled = product.availableWeights.includes(w);
                  const selected = weight === w;
                  return (
                    <button
                      key={w}
                      type="button"
                      disabled={!enabled}
                      onClick={() => setWeight(w)}
                      className={`rounded-2xl py-3 px-2 text-center border-2 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                        selected
                          ? "border-[#3B2118] bg-[#3B2118] text-[#FFF8F0]"
                          : "border-[#3B2118]/15 bg-[#FFF8F0]/50 text-[#24140F] hover:border-[#D5A45B]"
                      }`}
                    >
                      <span className="block text-sm font-bold">{w} LB</span>
                      <span className="block text-[10px] opacity-80">
                        {enabled ? `~${w * 4}–${w * 5} serv.` : "N/A"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* B. Cake Tiers */}
            <section className="rounded-3xl bg-white p-6 border border-[#3B2118]/10 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-bold text-[#24140F]">
                  B. Select Cake Tiers
                </h2>
                <span className="text-xs text-[#3B2118]/65">
                  Configurable for {product.cakeType}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ALL_TIERS.map((t) => {
                  const allowed = product.allowedTiers.includes(t);
                  const selected = tier === t;
                  const fee = pricingConfig.tierSurcharges[t];
                  return (
                    <button
                      key={t}
                      type="button"
                      disabled={!allowed}
                      onClick={() => setTier(t)}
                      className={`rounded-2xl p-3.5 text-left border-2 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                        selected
                          ? "border-[#3B2118] bg-[#3B2118] text-[#FFF8F0]"
                          : "border-[#3B2118]/15 bg-[#FFF8F0]/50 text-[#24140F] hover:border-[#D5A45B]"
                      }`}
                    >
                      <span className="block text-sm font-bold">{t}</span>
                      <span className="block text-xs opacity-80 mt-0.5">
                        {!allowed
                          ? "Not supported on this style"
                          : fee === 0
                          ? "Included"
                          : `+${formatINR(fee)} tier craft`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* C. Cake Flavour */}
            <section className="rounded-3xl bg-white p-6 border border-[#3B2118]/10 space-y-3">
              <h2 className="font-serif text-2xl font-bold text-[#24140F]">
                C. Choose Your Flavour
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1">
                {selectableFlavours.map((flav) => {
                  const selected = flavourId === flav.id;
                  return (
                    <button
                      key={flav.id}
                      type="button"
                      disabled={!flav.available}
                      onClick={() => setFlavourId(flav.id)}
                      className={`flex items-center justify-between gap-2 rounded-2xl p-3 text-left border-2 transition-all cursor-pointer disabled:opacity-45 ${
                        selected
                          ? "border-[#3B2118] bg-[#FFF8F0]"
                          : "border-[#3B2118]/10 bg-white hover:border-[#D5A45B]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="h-4 w-4 rounded-full shrink-0 border border-black/15"
                          style={{ backgroundColor: flav.accentHex }}
                        />
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-semibold text-[#24140F] truncate">
                            {flav.name}
                          </p>
                          <p className="text-[10px] text-[#3B2118]/65">{flav.group}</p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-[#B6843B] shrink-0">
                        {flav.surchargePerLb === 0
                          ? "Base"
                          : `+${formatINR(flav.surchargePerLb)}/LB`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* D & E. Customization + Occasion */}
            <section className="rounded-3xl bg-white p-6 border border-[#3B2118]/10 space-y-5">
              <h2 className="font-serif text-2xl font-bold text-[#24140F]">
                D. Personalize Design &amp; Occasion
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-[#3B2118]">Occasion</span>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="rounded-xl border border-[#3B2118]/20 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm text-[#24140F]"
                  >
                    {occasions.map((o) => (
                      <option key={o.id} value={o.title}>
                        {o.title}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-[#3B2118]">Cake Theme</span>
                  <select
                    value={cakeTheme}
                    onChange={(e) => setCakeTheme(e.target.value)}
                    className="rounded-xl border border-[#3B2118]/20 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm text-[#24140F]"
                  >
                    {pricingConfig.cakeThemes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-[#3B2118]">
                    Custom Message on Cake
                  </span>
                  <input
                    type="text"
                    value={cakeMessage}
                    onChange={(e) => setCakeMessage(e.target.value)}
                    placeholder="e.g. Happy Birthday Rahul!"
                    maxLength={60}
                    className="rounded-xl border border-[#3B2118]/20 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm text-[#24140F]"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-[#3B2118]">
                    Name / Age on Cake
                  </span>
                  <input
                    type="text"
                    value={cakeName}
                    onChange={(e) => setCakeName(e.target.value)}
                    placeholder="e.g. Ananya (Turning 5)"
                    maxLength={40}
                    className="rounded-xl border border-[#3B2118]/20 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm text-[#24140F]"
                  />
                </label>
              </div>

              {/* Cake Colour Swatches */}
              <div>
                <span className="block text-xs font-semibold text-[#3B2118] mb-2">
                  Cake Colour Palette: <strong className="text-[#B6843B]">{cakeColour}</strong>
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {pricingConfig.cakeColours.map((col) => {
                    const active = cakeColour === col.label;
                    return (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => setCakeColour(col.label)}
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs border transition-all cursor-pointer ${
                          active
                            ? "border-[#3B2118] bg-[#3B2118] text-[#FFF8F0]"
                            : "border-[#3B2118]/15 bg-[#FFF8F0]/60 text-[#24140F]"
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/15"
                          style={{ backgroundColor: col.hex }}
                        />
                        {col.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Cream / Decoration Style */}
              <div>
                <span className="block text-xs font-semibold text-[#3B2118] mb-2">
                  Cream or Decoration Style
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {pricingConfig.decorationStyleFees.map((deco) => {
                    const active = decorationStyleId === deco.id;
                    return (
                      <button
                        key={deco.id}
                        type="button"
                        onClick={() => setDecorationStyleId(deco.id)}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs border-2 text-left cursor-pointer ${
                          active
                            ? "border-[#3B2118] bg-[#FFF8F0] font-semibold"
                            : "border-[#3B2118]/10 bg-white hover:border-[#D5A45B]"
                        }`}
                      >
                        <span>{deco.label}</span>
                        <span className="text-[#B6843B]">
                          {deco.price === 0 ? "Included" : `+${formatINR(deco.price)}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Photo Reference */}
              <div>
                <span className="block text-xs font-semibold text-[#3B2118] mb-1.5">
                  Photo Reference (for Photo Cakes or Custom Inspiration)
                </span>
                <label className="flex items-center justify-between gap-3 rounded-2xl border border-dashed border-[#3B2118]/30 bg-[#FFF8F0]/60 px-4 py-3 cursor-pointer hover:border-[#D5A45B]">
                  <div className="flex items-center gap-3 min-w-0">
                    <Upload className="h-4 w-4 text-[#B6843B] shrink-0" />
                    <span className="text-xs text-[#3B2118]/80 truncate">
                      {photoReferenceName
                        ? `Selected: ${photoReferenceName} (remember to attach in WhatsApp chat)`
                        : "Upload reference photo or portrait (optional)"}
                    </span>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoSelect}
                    className="sr-only"
                  />
                  {photoPreviewUrl && (
                    <img
                      src={photoPreviewUrl}
                      alt="Reference preview"
                      className="h-10 w-10 rounded-lg object-cover shrink-0 border border-[#3B2118]/15"
                    />
                  )}
                </label>
              </div>

              {/* Add-ons */}
              <div>
                <span className="block text-xs font-semibold text-[#3B2118] mb-2">
                  Optional Celebration Add-ons
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    {
                      state: customTopper,
                      toggle: () => setCustomTopper((v) => !v),
                      opt: pricingConfig.addons.customTopper,
                    },
                    {
                      state: birthdayCandles,
                      toggle: () => setBirthdayCandles((v) => !v),
                      opt: pricingConfig.addons.birthdayCandles,
                    },
                    {
                      state: cakeKnife,
                      toggle: () => setCakeKnife((v) => !v),
                      opt: pricingConfig.addons.cakeKnife,
                    },
                    {
                      state: extraDecoration,
                      toggle: () => setExtraDecoration((v) => !v),
                      opt: pricingConfig.addons.extraDecoration,
                    },
                  ].map(({ state, toggle, opt }) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={toggle}
                      className={`flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs border-2 text-left cursor-pointer ${
                        state
                          ? "border-[#3B2118] bg-[#3B2118] text-[#FFF8F0]"
                          : "border-[#3B2118]/12 bg-white text-[#24140F]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded border ${
                            state
                              ? "border-[#D5A45B] bg-[#D5A45B] text-[#24140F]"
                              : "border-[#3B2118]/30"
                          }`}
                        >
                          {state && <Check className="h-3 w-3" />}
                        </span>
                        {opt.label}
                      </span>
                      <span className="font-semibold">+{formatINR(opt.price)}</span>
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[#3B2118]">
                  Special Instructions (e.g. low sugar, no fondant, pure Bhog prep)
                </span>
                <textarea
                  rows={2}
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  placeholder="Share any dietary preferences, colour notes, or design instructions..."
                  className="rounded-xl border border-[#3B2118]/20 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm text-[#24140F]"
                />
              </label>
            </section>

            {/* F. Delivery Information */}
            <section className="rounded-3xl bg-white p-6 border border-[#3B2118]/10 space-y-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#24140F]">
                  F. Delivery Information (Haridwar)
                </h2>
                <p className="text-xs text-[#3B2118]/65 mt-0.5">
                  Saved automatically for your WhatsApp checkout.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-[#3B2118]">Customer Name</span>
                  <input
                    type="text"
                    value={delivery.customerName}
                    onChange={(e) => updateDelivery({ customerName: e.target.value })}
                    placeholder="Your full name"
                    className="rounded-xl border border-[#3B2118]/20 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-[#3B2118]">Contact Number</span>
                  <input
                    type="tel"
                    value={delivery.phone}
                    onChange={(e) => updateDelivery({ phone: e.target.value })}
                    placeholder="+91 98XXXXXXXX"
                    className="rounded-xl border border-[#3B2118]/20 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm"
                  />
                </label>

                <label className="flex flex-col gap-1 sm:col-span-2">
                  <span className="text-xs font-semibold text-[#3B2118]">
                    Delivery Address in Haridwar
                  </span>
                  <input
                    type="text"
                    value={delivery.address}
                    onChange={(e) => updateDelivery({ address: e.target.value })}
                    placeholder="House / Flat No., Sector / Colony (e.g. Shivalik Nagar, Jwalapur, Kankhal)"
                    className="rounded-xl border border-[#3B2118]/20 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-[#3B2118]">Delivery Date</span>
                  <input
                    type="date"
                    value={delivery.deliveryDate}
                    onChange={(e) => updateDelivery({ deliveryDate: e.target.value })}
                    className="rounded-xl border border-[#3B2118]/20 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-[#3B2118]">
                    Preferred Delivery Time
                  </span>
                  <select
                    value={delivery.preferredTime}
                    onChange={(e) => updateDelivery({ preferredTime: e.target.value })}
                    className="rounded-xl border border-[#3B2118]/20 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm"
                  >
                    {siteConfig.deliveryTimeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1 sm:col-span-2">
                  <span className="text-xs font-semibold text-[#3B2118]">
                    Additional Delivery Instructions
                  </span>
                  <input
                    type="text"
                    value={delivery.additionalNotes}
                    onChange={(e) => updateDelivery({ additionalNotes: e.target.value })}
                    placeholder="Landmark, surprise call instructions, etc."
                    className="rounded-xl border border-[#3B2118]/20 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm"
                  />
                </label>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
