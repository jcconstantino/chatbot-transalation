const { jsPDF } = require('jspdf');
const fs = require('fs');

// Livestock knowledge base data
const knowledgeBase = [
  {
    filename: 'cattle-health-management.pdf',
    title: 'Cattle Health Management Guide',
    content: `
CATTLE HEALTH MANAGEMENT GUIDE

1. COMMON CATTLE DISEASES IN PHILIPPINES

Foot and Mouth Disease (FMD)
- Symptoms: Fever, blisters on mouth, feet, and udder
- Treatment: Vaccination, isolation, supportive care
- Prevention: Regular vaccination, quarantine new animals

Hemorrhagic Septicemia
- Symptoms: High fever, difficulty breathing, swelling
- Treatment: Antibiotics (Penicillin, Oxytetracycline)
- Prevention: Vaccination, proper ventilation

Bovine Tuberculosis
- Symptoms: Chronic cough, weight loss, enlarged lymph nodes
- Treatment: Culling affected animals
- Prevention: Regular testing, proper nutrition

2. FEEDING PROTOCOLS

Daily Feed Requirements:
- Adult cattle: 2-3% of body weight in dry matter
- Pregnant cows: Additional 20% feed
- Lactating cows: Additional 50% feed

Feed Composition:
- Roughage: 60-70% (grass, hay, silage)
- Concentrate: 30-40% (grains, protein meals)
- Minerals: 2-3% (salt, calcium, phosphorus)

3. BREEDING MANAGEMENT

Heat Detection:
- Signs: Restlessness, mounting behavior, clear discharge
- Duration: 12-18 hours
- Best breeding time: 12 hours after heat detection

Pregnancy Management:
- Gestation period: 280-285 days
- Dry period: 60 days before calving
- Nutrition: Increase protein and energy in last trimester

4. VACCINATION SCHEDULE

Core Vaccines:
- FMD: Every 6 months
- Hemorrhagic Septicemia: Annual
- Blackleg: Annual
- Brucellosis: Heifers at 4-8 months

5. EMERGENCY PROTOCOLS

Bloat Treatment:
1. Keep animal standing
2. Insert stomach tube
3. Administer anti-foaming agent
4. Call veterinarian immediately

Milk Fever:
1. Calcium gluconate IV injection
2. Keep animal warm
3. Monitor closely for 24 hours

Contact Information:
- Local Veterinarian: Required for serious cases
- Department of Agriculture: For disease reporting
- Livestock Extension Officer: For technical assistance
    `
  },
  {
    filename: 'swine-production-guide.pdf',
    title: 'Swine Production Management',
    content: `
SWINE PRODUCTION MANAGEMENT GUIDE

1. SWINE DISEASES AND TREATMENT

African Swine Fever (ASF)
- Symptoms: High fever, skin discoloration, sudden death
- Treatment: No cure available - strict biosecurity
- Prevention: Quarantine, disinfection, proper disposal

Classical Swine Fever
- Symptoms: Fever, loss of appetite, skin lesions
- Treatment: Supportive care, antibiotics for secondary infections
- Prevention: Vaccination, biosecurity measures

Swine Flu
- Symptoms: Coughing, sneezing, fever, lethargy
- Treatment: Supportive care, antibiotics if needed
- Prevention: Vaccination, good ventilation

2. FEEDING MANAGEMENT

Starter Feed (0-8 weeks):
- Protein: 20-22%
- Energy: 3,400 kcal/kg
- Feed intake: 0.5-1.5 kg/day

Grower Feed (8-16 weeks):
- Protein: 16-18%
- Energy: 3,300 kcal/kg
- Feed intake: 1.5-2.5 kg/day

Finisher Feed (16-24 weeks):
- Protein: 14-16%
- Energy: 3,200 kcal/kg
- Feed intake: 2.5-3.5 kg/day

3. BREEDING MANAGEMENT

Sow Management:
- First breeding: 7-8 months old, 120-140 kg
- Gestation period: 114 days (3 months, 3 weeks, 3 days)
- Weaning age: 21-28 days

Boar Management:
- First use: 8-10 months old
- Service ratio: 1 boar to 15-20 sows
- Rest period: 24 hours between services

4. HOUSING REQUIREMENTS

Farrowing Pen:
- Size: 2.4m x 1.8m
- Temperature: 18-20°C for sow, 30-32°C for piglets
- Flooring: Non-slip, easy to clean

Growing Pen:
- Space: 0.7-1.0 m²/pig
- Ventilation: 4-6 air changes/hour
- Feeding space: 30cm/pig

5. HEALTH MONITORING

Daily Checks:
- Feed intake monitoring
- Water consumption
- Body temperature (normal: 38.5-39.5°C)
- Behavior observation

Weekly Tasks:
- Weight monitoring
- Vaccination schedule
- Parasite control
- Facility maintenance

Emergency Contacts:
- Veterinary Services: For disease outbreaks
- Feed Suppliers: For nutrition consultation
- Equipment Maintenance: For facility repairs
    `
  },
  {
    filename: 'poultry-management-guide.pdf',
    title: 'Poultry Management and Care',
    content: `
POULTRY MANAGEMENT AND CARE GUIDE

1. COMMON POULTRY DISEASES

Newcastle Disease
- Symptoms: Respiratory distress, nervous signs, drop in egg production
- Treatment: No specific treatment - supportive care
- Prevention: Vaccination at day 1, 14, and every 3 months

Avian Influenza
- Symptoms: Sudden death, respiratory signs, drop in egg production
- Treatment: Culling affected birds
- Prevention: Biosecurity, vaccination, monitoring

Infectious Bronchitis
- Symptoms: Coughing, sneezing, reduced egg quality
- Treatment: Supportive care, antibiotics for secondary infections
- Prevention: Vaccination, proper ventilation

2. FEEDING PROGRAMS

Broiler Feeding:
- Starter (0-3 weeks): 23% protein, 3,000 kcal/kg
- Grower (3-6 weeks): 20% protein, 3,100 kcal/kg
- Finisher (6-8 weeks): 18% protein, 3,200 kcal/kg

Layer Feeding:
- Pullet (0-18 weeks): 18-20% protein
- Layer (18+ weeks): 16-18% protein, 2,750 kcal/kg
- Calcium: 3.5-4.0% for laying hens

3. HOUSING MANAGEMENT

Broiler Housing:
- Space: 10-12 birds/m²
- Temperature: 32°C (week 1), reduce 3°C weekly
- Lighting: 23 hours light, 1 hour dark

Layer Housing:
- Space: 4-5 birds/m² (floor), 750 cm²/bird (cage)
- Nest boxes: 1 box per 4-5 hens
- Perch space: 15-20 cm/bird

4. EGG PRODUCTION MANAGEMENT

Peak Production:
- Age: 24-28 weeks
- Production rate: 85-95%
- Feed consumption: 110-120g/day

Factors Affecting Production:
- Lighting: 14-16 hours/day
- Temperature: 18-24°C optimal
- Water: 200-250ml/day/bird
- Stress: Minimize handling and noise

5. VACCINATION SCHEDULE

Day 1: Marek's disease, Newcastle disease
Day 7: Infectious bronchitis
Day 14: Newcastle disease (booster)
Day 21: Infectious bursal disease
Week 8: Newcastle disease
Week 12: Fowl pox
Week 16: Newcastle disease (pre-lay)

6. BIOSECURITY MEASURES

Entry Controls:
- Footbaths with disinfectant
- Protective clothing
- Hand sanitization
- Vehicle disinfection

Daily Practices:
- Remove dead birds immediately
- Clean feeders and waterers
- Monitor bird behavior
- Record keeping

Emergency Response:
- Isolate sick birds
- Contact veterinarian
- Implement quarantine
- Report to authorities if required

Contact Information:
- Poultry Veterinarian: For health issues
- Feed Nutritionist: For feeding programs
- Extension Services: For technical support
    `
  },
  {
    filename: 'goat-sheep-management.pdf',
    title: 'Goat and Sheep Management Guide',
    content: `
GOAT AND SHEEP MANAGEMENT GUIDE

1. COMMON DISEASES AND TREATMENTS

Pneumonia
- Symptoms: Coughing, nasal discharge, fever, difficulty breathing
- Treatment: Antibiotics (Oxytetracycline), supportive care
- Prevention: Proper ventilation, avoid overcrowding

Internal Parasites (Worms)
- Symptoms: Weight loss, pale gums, diarrhea, bottle jaw
- Treatment: Deworming agents (Albendazole, Ivermectin)
- Prevention: Rotational grazing, regular fecal testing

Foot Rot
- Symptoms: Lameness, foul smell, separation of hoof wall
- Treatment: Hoof trimming, topical antibiotics, zinc sulfate
- Prevention: Dry housing, regular hoof trimming

2. FEEDING MANAGEMENT

Daily Requirements:
- Dry matter: 3-4% of body weight
- Protein: 12-16% (growing), 8-12% (maintenance)
- Water: 3-5 liters/day

Feed Types:
- Pasture: Primary feed source
- Hay: During dry season
- Concentrates: For pregnant/lactating animals
- Minerals: Free choice salt and mineral mix

3. BREEDING MANAGEMENT

Goat Breeding:
- First breeding: 8-12 months, 60-70% mature weight
- Gestation: 150 days (5 months)
- Breeding season: Year-round
- Buck to doe ratio: 1:30-50

Sheep Breeding:
- First breeding: 8-12 months, 60-70% mature weight
- Gestation: 147 days (5 months)
- Breeding season: Seasonal (fall/winter)
- Ram to ewe ratio: 1:30-35

4. KIDDING/LAMBING MANAGEMENT

Pre-Birth Preparation:
- Separate pregnant animals 2 weeks before due date
- Provide clean, dry shelter
- Increase feed quality and quantity
- Monitor closely for signs of labor

Birth Assistance:
- Normal presentation: Front feet first, head between legs
- Assist only if necessary
- Clean newborn's nose and mouth
- Ensure colostrum intake within 2 hours

5. HEALTH MONITORING

Daily Observations:
- Appetite and water consumption
- Body condition scoring
- Behavior changes
- Temperature (normal: 38.5-40°C)

Monthly Tasks:
- Weight monitoring
- Hoof trimming
- Parasite monitoring
- Vaccination updates

6. VACCINATION PROGRAM

Core Vaccines:
- CDT (Clostridium): Annual
- Pneumonia: Bi-annual
- Rabies: Annual (if required)

Optional Vaccines:
- Caseous lymphadenitis
- Chlamydia (for breeding animals)
- Contagious ecthyma

7. HOUSING REQUIREMENTS

Shelter Specifications:
- Space: 1.5-2 m²/animal (goats), 1-1.5 m²/animal (sheep)
- Height: 2.5-3 meters
- Ventilation: Natural airflow, avoid drafts
- Flooring: Raised, well-drained

Fencing:
- Height: 1.2-1.5 meters
- Spacing: 10-15 cm between wires
- Gates: Wide enough for equipment access

8. RECORD KEEPING

Essential Records:
- Individual animal identification
- Breeding dates and outcomes
- Health treatments and vaccinations
- Feed consumption and costs
- Production records (milk, meat, fiber)

Emergency Contacts:
- Large Animal Veterinarian
- Local Extension Agent
- Feed Supplier
- Equipment Repair Services
    `
  },
  {
    filename: 'fish-aquaculture-guide.pdf',
    title: 'Fish and Aquaculture Management',
    content: `
FISH AND AQUACULTURE MANAGEMENT GUIDE

1. COMMON FISH DISEASES

Bacterial Infections
- Symptoms: Red spots, fin rot, cloudy eyes, lethargy
- Treatment: Antibiotics (Oxytetracycline), salt baths
- Prevention: Good water quality, proper stocking density

Fungal Infections
- Symptoms: Cotton-like growth on skin/fins
- Treatment: Antifungal medications, salt treatment
- Prevention: Avoid injuries, maintain water quality

Parasitic Infections
- Symptoms: Flashing, rubbing, white spots
- Treatment: Antiparasitic medications, formalin baths
- Prevention: Quarantine new fish, regular monitoring

2. WATER QUALITY MANAGEMENT

Critical Parameters:
- Temperature: Species-specific (25-30°C for tilapia)
- pH: 6.5-8.5
- Dissolved Oxygen: >5 ppm
- Ammonia: <0.5 ppm
- Nitrite: <0.1 ppm

Daily Monitoring:
- Temperature (morning and evening)
- Dissolved oxygen levels
- Fish behavior observation
- Feed consumption rates

3. FEEDING MANAGEMENT

Tilapia Feeding:
- Fry: 40-50% protein, 8-10 times/day
- Fingerlings: 28-32% protein, 4-6 times/day
- Adults: 25-28% protein, 2-3 times/day

Milkfish Feeding:
- Natural food: Algae, plankton
- Supplemental feed: 20-25% protein
- Feeding rate: 3-5% body weight/day

4. POND MANAGEMENT

Pond Preparation:
- Drain and dry pond bottom
- Apply lime (200-500 kg/ha)
- Fill with water gradually
- Allow 1-2 weeks before stocking

Stocking Density:
- Tilapia: 2-5 fish/m² (extensive), 10-20 fish/m² (intensive)
- Milkfish: 1-3 fish/m² (extensive), 5-10 fish/m² (intensive)
- Catfish: 50-100 fish/m² (intensive systems)

5. BREEDING MANAGEMENT

Tilapia Breeding:
- Broodstock ratio: 1 male to 3-4 females
- Breeding age: 6-8 months
- Spawning cycle: Every 4-6 weeks
- Fry collection: Use hapas or separate ponds

Milkfish Breeding:
- Requires specialized hatchery facilities
- Natural spawning in sea cages
- Artificial hormone induction
- Larval rearing in controlled environment

6. HARVEST MANAGEMENT

Harvest Timing:
- Market size achievement
- Optimal weather conditions
- Market price considerations
- Pond rotation schedule

Harvest Methods:
- Complete draining
- Seine netting
- Selective harvesting
- Grading and sorting

7. DISEASE PREVENTION

Biosecurity Measures:
- Quarantine new stock
- Disinfect equipment
- Control access to ponds
- Proper disposal of dead fish

Health Monitoring:
- Daily fish behavior observation
- Weekly sampling for health checks
- Monthly water quality testing
- Record keeping of mortalities

8. EMERGENCY PROCEDURES

Oxygen Depletion:
- Increase aeration immediately
- Reduce feeding
- Partial water exchange
- Monitor fish closely

Disease Outbreak:
- Isolate affected fish
- Stop feeding temporarily
- Consult fish health specialist
- Apply appropriate treatment

Pond Leakage:
- Identify leak source
- Temporary repairs with clay/plastic
- Plan for complete pond renovation
- Transfer fish if necessary

Contact Information:
- Aquaculture Veterinarian
- Fish Health Laboratory
- Feed Suppliers
- Equipment Maintenance
- Local Fisheries Office
    `
  }
];

// Generate PDFs
async function generatePDFs() {
  for (const document of knowledgeBase) {
    const doc = new jsPDF();
    
    // Set font
    doc.setFont('helvetica');
    
    // Add title
    doc.setFontSize(16);
    doc.text(document.title, 20, 20);
    
    // Add content
    doc.setFontSize(10);
    const lines = doc.splitTextToSize(document.content, 170);
    doc.text(lines, 20, 35);
    
    // Save PDF
    const pdfBuffer = doc.output('arraybuffer');
    fs.writeFileSync(`./pdfs/${document.filename}`, Buffer.from(pdfBuffer));
    
    console.log(`Generated: ${document.filename}`);
  }
}

// Create pdfs directory
if (!fs.existsSync('./pdfs')) {
  fs.mkdirSync('./pdfs');
}

// Generate all PDFs
generatePDFs().then(() => {
  console.log('All PDFs generated successfully!');
}).catch(error => {
  console.error('Error generating PDFs:', error);
});
