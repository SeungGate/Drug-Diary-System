import medicines from "@/data/medication-duration-warnings.json";

export async function GET() {
  const ingredients = new Set(medicines.map((medicine) => medicine.ingredientCode));
  const durationBands = medicines.reduce((bands, medicine) => {
    const band = medicine.maxDurationDays <= 7 ? "7일 이하" : medicine.maxDurationDays <= 30 ? "8~30일" : "31일 이상";
    bands[band] += 1;
    return bands;
  }, { "7일 이하": 0, "8~30일": 0, "31일 이상": 0 });
  return Response.json({
    sourceDate: "2026-07-21",
    count: medicines.length,
    ingredientCount: ingredients.size,
    durationBands,
    medicines,
  });
}
