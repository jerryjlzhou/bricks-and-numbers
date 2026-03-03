"use client";

import Card, { CardTitle } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import ProgressBar from "@/components/ui/ProgressBar";
import { jvAgreement } from "@/data/landowner";
import { useApp } from "@/context/AppContext";
import { formatCurrency } from "@/lib/utils";
import { Check, Clock, Circle, FileText, Shield, Handshake } from "lucide-react";

export default function JVAgreementPage() {
  const { showToast } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Joint Venture Agreement</h1>
        <p className="text-gray-500 text-sm mt-1">Your partnership with {jvAgreement.developer}</p>
      </div>

      {/* Agreement Summary */}
      <Card className="bg-gradient-to-r from-navy to-[#2a3f6a] text-white border-none">
        <div className="flex items-center gap-3 mb-4">
          <Handshake className="h-6 w-6" />
          <h2 className="text-xl font-bold">JV Partnership Active</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-xs text-gray-400">Partner</p>
            <p className="text-lg font-bold">{jvAgreement.developer}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Your Share</p>
            <p className="text-lg font-bold">{jvAgreement.landownerShare}%</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Project Value</p>
            <p className="text-lg font-bold">{formatCurrency(jvAgreement.projectValue)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Escrow Deposited</p>
            <p className="text-lg font-bold text-green-400">{formatCurrency(jvAgreement.escrowDeposited)}</p>
          </div>
        </div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Draft Document */}
        <Card>
          <CardTitle>Agreement Document</CardTitle>
          <div className="mt-4 bg-gray-50 border border-gray-200 rounded-lg p-6 space-y-4 text-sm">
            <div className="text-center border-b pb-4">
              <p className="font-bold text-navy">JOINT VENTURE AGREEMENT</p>
              <p className="text-gray-500 text-xs">Between Sarah Landowner &amp; UrbanVenture Group</p>
            </div>
            <div>
              <p className="font-semibold text-navy">1. Parties</p>
              <p className="text-gray-600">Landowner: Sarah Landowner | Developer: UrbanVenture Group Pty Ltd</p>
            </div>
            <div>
              <p className="font-semibold text-navy">2. Property</p>
              <p className="text-gray-600">42 Wallaby Way, Sydney NSW 2000 (Lot 7 DP 123456)</p>
            </div>
            <div>
              <p className="font-semibold text-navy">3. Profit Split</p>
              <p className="text-gray-600">50% Landowner / 50% Developer after costs</p>
            </div>
            <div>
              <p className="font-semibold text-navy">4. Escrow</p>
              <p className="text-gray-600">$200,000 security deposit held in escrow</p>
            </div>
            <div className="bg-navy/5 p-3 rounded text-xs text-center text-gray-400">
              ... Document continues (8 pages) ...
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <Button onClick={() => showToast("Agreement downloaded")}>
              <FileText className="h-4 w-4" /> Download
            </Button>
            <Button variant="outline" onClick={() => showToast("Sent to solicitor")}>Send to Solicitor</Button>
          </div>
        </Card>

        {/* Milestones & Escrow */}
        <div className="space-y-6">
          <Card>
            <CardTitle>Project Milestones</CardTitle>
            <div className="space-y-4 mt-4">
              {jvAgreement.milestones.map((m, i) => (
                <div key={m.label} className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    m.status === "complete" ? "bg-green-600" :
                    m.status === "current" ? "bg-maroon" : "bg-gray-200"
                  }`}>
                    {m.status === "complete" ? <Check className="h-4 w-4 text-white" /> :
                     m.status === "current" ? <Clock className="h-4 w-4 text-white" /> :
                     <Circle className="h-4 w-4 text-gray-400" />}
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${m.status === "upcoming" ? "text-gray-400" : "text-navy"}`}>
                      {m.label}
                    </p>
                    {m.amount > 0 && (
                      <p className="text-xs text-gray-500">{formatCurrency(m.amount)}</p>
                    )}
                  </div>
                  <Badge variant={
                    m.status === "complete" ? "success" :
                    m.status === "current" ? "warning" : "default"
                  }>
                    {m.status}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-2 mb-4">
              <Shield className="h-5 w-5 text-green-600" />
              <CardTitle>Escrow Protection</CardTitle>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Deposited Amount</span>
                <span className="font-bold text-green-600">{formatCurrency(jvAgreement.escrowDeposited)}</span>
              </div>
              <ProgressBar value={100} color="bg-green-600" />
              <p className="text-xs text-gray-500">Escrow deposit fully secured by UrbanVenture Group</p>
            </div>
            <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-600" />
                <span className="text-sm text-green-700 font-medium">All escrow checklist items verified</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
