export interface PartnerItem {
  id: string;
  name: string;
  logoUrl: string;
}

/**
 * Full-color collaboration logos saved locally in /public/images/partners/.
 * Confirm official authorization/affiliation before publishing live.
 */
export const PARTNERS_ROW_1: PartnerItem[] = [
  { id: "p-01", name: "Prime Minister's National Technology Park", logoUrl: "/images/partners/pm-ntp.png" },
  { id: "p-02", name: "Tech Destination Pakistan", logoUrl: "/images/partners/tech-destination-pakistan.png" },
  { id: "p-03", name: "Pakistan Software Export Board (PSEB)", logoUrl: "/images/partners/pseb.png" },
  { id: "p-04", name: "Punjab Skills Development Authority (PSDA)", logoUrl: "/images/partners/psda.png" },
  { id: "p-05", name: "Punjab Board of Technical Education (PBTE)", logoUrl: "/images/partners/pbte.png" },
  { id: "p-06", name: "British Council", logoUrl: "/images/partners/british-council.png" },
];

export const PARTNERS_ROW_2: PartnerItem[] = [
  { id: "p-07", name: "Microsoft", logoUrl: "/images/partners/microsoft.png" },
  { id: "p-08", name: "Cisco Networking Academy", logoUrl: "/images/partners/cisco-netacad.png" },
  { id: "p-09", name: "PSI Authorized Test Center", logoUrl: "/images/partners/psi.png" },
  { id: "p-10", name: "Pearson VUE Authorized Test Center", logoUrl: "/images/partners/pearson-vue.png" },
  { id: "p-11", name: "NAVTTC", logoUrl: "/images/partners/navttc.png" },
  { id: "p-12", name: "Punjab Information Technology Board (PITB)", logoUrl: "/images/partners/pitb.png" },
];
