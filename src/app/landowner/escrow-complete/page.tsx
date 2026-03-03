"use client";

import Card, { CardTitle } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { escrowData } from "@/data/landowner";
import { useApp } from "@/context/AppContext";
import { formatCurrency } from "@/lib/utils";
import { CheckCircle, Download, PartyPopper, ArrowRight } from "lucide-react";

export default function EscrowCompletePage() {
  const { showToast } = useApp();

  return (
    <div className="space-y-6">
      {/* Congratulations Banner */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl p-8 text-white text-center">
        <PartyPopper className="h-12 w-12 mx-auto mb-4" />
        <h1 className="text-3xl font-bold mb-2">Congratulations!</h1>
        <p className="text-green-100 text-lg">Your escrow payment has been successfully completed</p>
        <div className="mt-6 bg-white/10 backdrop-blur rounded-xl p-6 inline-block">
          <p className="text-sm text-green-200">Total Payout</p>
          <p className="text-5xl font-bold">{formatCurrency(escrowData.totalPayout)}</p>
        </div>
      </div>

      {/* Payment Details */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <p className="text-sm text-gray-500">Deposit Amount</p>
          <p className="text-2xl font-bold text-navy">{formatCurrency(escrowData.depositAmount)}</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-500">Interest Earned</p>
          <p className="text-2xl font-bold text-green-600">{formatCurrency(escrowData.interestEarned)}</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-500">Total Received</p>
          <p className="text-2xl font-bold text-navy">{formatCurrency(escrowData.totalPayout)}</p>
          <Badge variant="success" className="mt-1">Paid</Badge>
        </Card>
      </div>

      {/* Payment History */}
      <Card>
        <CardTitle>Payment History</CardTitle>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 text-gray-500 font-medium">Date</th>
                <th className="text-left py-3 text-gray-500 font-medium">Description</th>
                <th className="text-left py-3 text-gray-500 font-medium">Type</th>
                <th className="text-right py-3 text-gray-500 font-medium">Amount</th>
              </tr>
            </thead>
            <tbody>
              {escrowData.paymentHistory.map((p) => (
                <tr key={p.date + p.description} className="border-b last:border-0">
                  <td className="py-3 text-gray-600">{p.date}</td>
                  <td className="py-3 text-navy font-medium">{p.description}</td>
                  <td className="py-3">
                    <Badge variant={p.type === "deposit" ? "info" : "success"}>
                      {p.type}
                    </Badge>
                  </td>
                  <td className="py-3 text-right font-semibold text-green-600">
                    +{formatCurrency(p.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Actions */}
      <div className="flex gap-3">
        <Button onClick={() => showToast("Receipt downloaded")}>
          <Download className="h-4 w-4" /> Download Receipt
        </Button>
        <Button variant="outline" onClick={() => showToast("Statement downloaded")}>
          Download Full Statement
        </Button>
      </div>

      {/* Next Steps */}
      <Card className="bg-navy/5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-navy">What&apos;s Next?</h3>
            <p className="text-sm text-gray-600 mt-1">
              Your JV project is now fully underway. Track construction progress from your dashboard.
            </p>
          </div>
          <Button variant="secondary" onClick={() => showToast("Redirecting to dashboard")}>
            View Dashboard <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </Card>
    </div>
  );
}
