import type { Metadata } from "next";
import { PasswordForm } from "@/components/admin/password-form";
import { SettingsForm, type GatewayChannels } from "@/components/admin/settings-form";
import { AdminMain } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { PAYMENT_GROUPS, paymentMethodInfo } from "@/lib/order-status";
import { getPaymentProvider } from "@/lib/payments";
import { getStoreSettings } from "@/lib/settings";
import { getMessages } from "@/i18n/server";
import { adminMessages } from "@/i18n/messages/admin";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getMessages(adminMessages);
  return { title: t.meta.settings };
}

/** pen: Admin / Store settings (j3evM). */
export default async function AdminSettingsPage() {
  const admin = await requireAdmin();
  const [s, channels] = await Promise.all([getStoreSettings(), getPaymentProvider().channels()]);
  // Each kind's channels that are active on the gateway, by the name checkout shows (banks without "Virtual Account").
  const offered = (kind: keyof GatewayChannels) =>
    channels
      ? (PAYMENT_GROUPS.find((g) => g.key === kind)?.methods ?? [])
          .filter((m) => channels.methods.has(m))
          .map((m) => paymentMethodInfo[m].name.replace(/ Virtual Account$/, ""))
      : null;
  const gateway: GatewayChannels = { va: offered("va"), retail: offered("retail"), qris: offered("qris"), ewallet: offered("ewallet") };
  return (
    <AdminMain>
      <SettingsForm
        values={{
          storeName: s.storeName,
          city: s.city,
          email: s.email,
          notifyEmail: s.notifyEmail ?? "",
          phone: s.phone,
          address: s.address,
          pickupEnabled: s.pickupEnabled,
          deliveryEnabled: s.deliveryEnabled,
          opensAt: s.opensAt,
          closesAt: s.closesAt,
          openDays: s.openDays.split(",").filter(Boolean),
          deliveryFee: s.deliveryFee,
          deliveryBaseKm: s.deliveryBaseKm,
          deliveryPerKm: s.deliveryPerKm,
          deliveryMaxKm: s.deliveryMaxKm,
          storeLat: s.storeLat,
          storeLng: s.storeLng,
          vaEnabled: s.vaEnabled,
          retailEnabled: s.retailEnabled,
          qrisEnabled: s.qrisEnabled,
          ewalletEnabled: s.ewalletEnabled,
        }}
        gateway={gateway}
      />
      {/* A separate form with its own button, below the store settings' save bar (the main column's gap apart). */}
      <PasswordForm email={admin.email} />
    </AdminMain>
  );
}
