"use client";

import Card, { CardTitle } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { developerOffers } from "@/data/landowner";
import { useApp } from "@/context/AppContext";
import { Star, Check, Building } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function OffersPage() {
  const { showToast } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Developer Offers</h1>
        <p className="text-gray-500 text-sm mt-1">Review and compare offers from verified developers</p>
      </div>

      <div className="grid gap-6">
        {developerOffers.map((offer, i) => (
          <Card key={offer.company} className={i === 2 ? "ring-2 ring-green-500 relative" : ""}>
            {i === 2 && (
              <div className="absolute -top-3 left-4">
                <Badge variant="success">BEST VALUE</Badge>
              </div>
            )}
            <div className="flex flex-col md:flex-row md:items-start gap-6">
              {/* Left - Developer Info */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-navy rounded-xl flex items-center justify-center">
                    <Building className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-navy">{offer.company}</h3>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, s) => (
                          <Star
                            key={s}
                            className={`h-3.5 w-3.5 ${s < Math.floor(offer.rating) ? "text-amber-400 fill-amber-400" : "text-gray-300"}`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500">{offer.rating} ({offer.reviews} reviews)</span>
                    </div>
                  </div>
                </div>
                <Badge variant={offer.type === "Joint Venture" ? "purple" : "info"} className="mb-3">
                  {offer.type}
                </Badge>
                <p className="text-sm text-gray-500">Timeline: {offer.timeline}</p>
                <div className="mt-3">
                  <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Conditions</p>
                  <ul className="space-y-1">
                    {offer.conditions.map((c) => (
                      <li key={c} className="text-sm text-gray-600 flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-green-600 shrink-0" /> {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right - Price + Actions */}
              <div className="md:text-right space-y-3">
                <div>
                  <p className="text-sm text-gray-500">Offer Amount</p>
                  <p className="text-3xl font-bold text-navy">{formatCurrency(offer.amount)}</p>
                </div>
                <div className="flex md:flex-col gap-2">
                  <Button onClick={() => showToast(`Accepted offer from ${offer.company}`)}>Accept Offer</Button>
                  <Button variant="outline" onClick={() => showToast(`Counter-offer sent to ${offer.company}`)}>Counter</Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
