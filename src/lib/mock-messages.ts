export interface DeliveredMessage {
  id: number;
  sender: string;
  from: string;
  text: string;
}

/* أمثلة للعرض فقط: مش رسائل حقيقية */
export const MOCK_MESSAGES: DeliveredMessage[] = [
  {
    id: 1,
    sender: "محمد",
    from: "إسطنبول",
    text: "كل سنة وانتي أحلى شي بحياتي يمّا.",
  },
  {
    id: 2,
    sender: "ليلى",
    from: "دبي",
    text: "مبروك النجاح يا بطل، فخورة فيك كتير.",
  },
  {
    id: 3,
    sender: "أحمد",
    from: "الدوحة",
    text: "عيد ميلاد سعيد يا بابا، بنشوفك قريب.",
  },
];