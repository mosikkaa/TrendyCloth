'use client'
import {useState} from "react";

const flashcards = [
    { "id": 1, "english": "Ambiguous", "georgian": "ორაზროვანი", "category": "Academic" },
    { "id": 2, "english": "Cognizant", "georgian": "გაცნობიერებული", "category": "Professional" },
    { "id": 3, "english": "To exacerbate", "georgian": "გამწვავება", "category": "Verb" },
    { "id": 4, "english": "Inherent", "georgian": "თანდაყოლილი", "category": "Academic" },
    { "id": 5, "english": "Pragmatic", "georgian": "პრაგმატული", "category": "General" },
    { "id": 6, "english": "Subsequent", "georgian": "შემდგომი", "category": "Academic" },
    { "id": 7, "english": "To scrutinize", "georgian": "დაწვრილებით შესწავლა", "category": "Verb" },
    { "id": 8, "english": "Resilient", "georgian": "მდგრადი", "category": "Adjective" },
    { "id": 9, "english": "To deviate", "georgian": "გადახვევა", "category": "Verb" },
    { "id": 10, "english": "Ubiquitous", "georgian": "ყოველგანმყოფი", "category": "Adjective" },
    { "id": 11, "english": "To advocate", "georgian": "მხარდაჭერა / ადვოკატირება", "category": "Verb" },
    { "id": 12, "english": "Eloquent", "georgian": "მჭევრმეტყველი", "category": "Adjective" },
    { "id": 13, "english": "Hypothetical", "georgian": "ჰიპოთეტური", "category": "Academic" },
    { "id": 14, "english": "Paradigm", "georgian": "პარადიგმა", "category": "Noun" },
    { "id": 15, "english": "To compensate", "georgian": "ანაზღაურება / კომპენსირება", "category": "Verb" },
    { "id": 16, "english": "Feasible", "georgian": "განხორციელებადი", "category": "Professional" },
    { "id": 17, "english": "Prevalent", "georgian": "გავრცელებული", "category": "Adjective" },
    { "id": 18, "english": "To diminish", "georgian": "შემცირება", "category": "Verb" },
    { "id": 19, "english": "Contradictory", "georgian": "წინააღმდეგობრივი", "category": "Academic" },
    { "id": 20, "english": "Bias", "georgian": "მიკერძოება", "category": "Noun" },
    { "id": 21, "english": "To fluctuate", "georgian": "მერყეობა", "category": "Verb" },
    { "id": 22, "english": "Profound", "georgian": "ღრმა", "category": "Adjective" },
    { "id": 23, "english": "Empirical", "georgian": "ემპირიული", "category": "Academic" },
    { "id": 24, "english": "To implement", "georgian": "განხორციელება / დანერგვა", "category": "Verb" },
    { "id": 25, "english": "Sustainability", "georgian": "მდგრადობა", "category": "Noun" },
    { "id": 26, "english": "To reinforce", "georgian": "განმტკიცება", "category": "Verb" },
    { "id": 27, "english": "Implicit", "georgian": "არაპირდაპირი / ნაგულისხმევი", "category": "Academic" },
    { "id": 28, "english": "Explicit", "georgian": "აშკარა / პირდაპირი", "category": "Academic" },
    { "id": 29, "english": "Incentive", "georgian": "სტიმული", "category": "Noun" },
    { "id": 30, "english": "To undermine", "georgian": "ძირის გამოთხრა", "category": "Verb" },
    { "id": 31, "english": "Versatile", "georgian": "მრავალმხრივი", "category": "Adjective" },
    { "id": 32, "english": "Acknowledge", "georgian": "აღიარება", "category": "Verb" },
    { "id": 33, "english": "Acquire", "georgian": "შეძენა", "category": "Verb" },
    { "id": 34, "english": "Allocate", "georgian": "გამოყოფა", "category": "Verb" },
    { "id": 35, "english": "Anticipate", "georgian": "მოლოდინი", "category": "Verb" },
    { "id": 36, "english": "Articulate", "georgian": "აზრის ნათლად გამოხატვა", "category": "Adjective/Verb" },
    { "id": 37, "english": "Assertive", "georgian": "თავდაჯერებული", "category": "Adjective" },
    { "id": 38, "english": "Authentic", "georgian": "ავთენტური", "category": "Adjective" },
    { "id": 39, "english": "Benevolent", "georgian": "კეთილგანწყობილი", "category": "Adjective" },
    { "id": 40, "english": "Coherent", "georgian": "თანმიმდევრული", "category": "Adjective" },
    { "id": 41, "english": "Collaborate", "georgian": "თანამშრომლობა", "category": "Verb" },
    { "id": 42, "english": "Compelling", "georgian": "დამაჯერებელი", "category": "Adjective" },
    { "id": 43, "english": "Comprehensive", "georgian": "ყოვლისმომცველი", "category": "Adjective" },
    { "id": 44, "english": "Concede", "georgian": "დათმობა", "category": "Verb" },
    { "id": 45, "english": "Conducive", "georgian": "ხელსაყრელი", "category": "Adjective" },
    { "id": 46, "english": "Constraint", "georgian": "შეზღუდვა", "category": "Noun" },
    { "id": 47, "english": "Contingent", "georgian": "დამოკიდებული", "category": "Adjective" },
    { "id": 48, "english": "Crucial", "georgian": "გადამწყვეტი", "category": "Adjective" },
    { "id": 49, "english": "Cumbersome", "georgian": "მოუხერხებელი", "category": "Adjective" },
    { "id": 50, "english": "Decisive", "georgian": "გადამწყვეტი", "category": "Adjective" },
    { "id": 51, "english": "Deficit", "georgian": "დეფიციტი", "category": "Noun" },
    { "id": 52, "english": "Deliberate", "georgian": "განზრახ", "category": "Adjective" },
    { "id": 53, "english": "Deteriorate", "georgian": "გაუარესება", "category": "Verb" },
    { "id": 54, "english": "Diffusion", "georgian": "დიფუზია / გავრცელება", "category": "Noun" },
    { "id": 55, "english": "Dignity", "georgian": "ღირსება", "category": "Noun" },
    { "id": 56, "english": "Discrimination", "georgian": "დისკრიმინაცია", "category": "Noun" },
    { "id": 57, "english": "Disparity", "georgian": "უთანასწორობა", "category": "Noun" },
    { "id": 58, "english": "Distinctive", "georgian": "გამორჩეული", "category": "Adjective" },
    { "id": 59, "english": "Distortion", "georgian": "დამახინჯება", "category": "Noun" },
    { "id": 60, "english": "Diverse", "georgian": "მრავალფეროვანი", "category": "Adjective" },
    { "id": 61, "english": "Dominant", "georgian": "დომინანტური", "category": "Adjective" },
    { "id": 62, "english": "Drastic", "georgian": "მკვეთრი", "category": "Adjective" },
    { "id": 63, "english": "Durable", "georgian": "გამძლე", "category": "Adjective" },
    { "id": 64, "english": "Dynamic", "georgian": "დინამიური", "category": "Adjective" },
    { "id": 65, "english": "Elaborate", "georgian": "დამუშავებული / რთული", "category": "Adjective/Verb" },
    { "id": 66, "english": "Eliminate", "georgian": "აღმოფხვრა", "category": "Verb" },
    { "id": 67, "english": "Emphasize", "georgian": "ხაზგასმა", "category": "Verb" },
    { "id": 68, "english": "Encounter", "georgian": "შეხვედრა", "category": "Noun/Verb" },
    { "id": 69, "english": "Enhance", "georgian": "გაუმჯობესება", "category": "Verb" },
    { "id": 70, "english": "Enormous", "georgian": "უზარმაზარი", "category": "Adjective" },
    { "id": 71, "english": "Equitable", "georgian": "სამართლიანი", "category": "Adjective" },
    { "id": 72, "english": "Equivalent", "georgian": "ექვივალენტური", "category": "Adjective" },
    { "id": 73, "english": "Essential", "georgian": "არსებითი / აუცილებელი", "category": "Adjective" },
    { "id": 74, "english": "Establish", "georgian": "დაარსება / ჩამოყალიბება", "category": "Verb" },
    { "id": 75, "english": "Evaluation", "georgian": "შეფასება", "category": "Noun" },
    { "id": 76, "english": "Evident", "georgian": "აშკარა", "category": "Adjective" },
    { "id": 77, "english": "Evolution", "georgian": "ევოლუცია", "category": "Noun" },
    { "id": 78, "english": "Exaggerate", "georgian": "გადაჭარბება", "category": "Verb" },
    { "id": 79, "english": "Exceed", "georgian": "გადაჭარბება", "category": "Verb" },
    { "id": 80, "english": "Exclusion", "georgian": "გამორიცხვა", "category": "Noun" },
    { "id": 81, "english": "Exclusive", "georgian": "ექსკლუზიური", "category": "Adjective" },
    { "id": 82, "english": "Exhaustive", "georgian": "ამომწურავი", "category": "Adjective" },
    { "id": 83, "english": "Expansion", "georgian": "გაფართოება", "category": "Noun" },
    { "id": 84, "english": "Expectation", "georgian": "მოლოდინი", "category": "Noun" },
    { "id": 85, "english": "Expertise", "georgian": "ექსპერტიზა / ცოდნა", "category": "Noun" },
    { "id": 86, "english": "Exploitation", "georgian": "ექსპლუატაცია", "category": "Noun" },
    { "id": 87, "english": "Extensive", "georgian": "ვრცელი", "category": "Adjective" },
    { "id": 88, "english": "External", "georgian": "გარე", "category": "Adjective" },
    { "id": 89, "english": "Facilitate", "georgian": "ხელის შეწყობა", "category": "Verb" },
    { "id": 90, "english": "Factor", "georgian": "ფაქტორი", "category": "Noun" },
    { "id": 91, "english": "Flaw", "georgian": "ნაკლი", "category": "Noun" },
    { "id": 92, "english": "Flexible", "georgian": "მოქნილი", "category": "Adjective" },
    { "id": 93, "english": "Formal", "georgian": "ფორმალური", "category": "Adjective" },
    { "id": 94, "english": "Fundamental", "georgian": "ფუნდამენტური", "category": "Adjective" },
    { "id": 95, "english": "Generated", "georgian": "გენერირებული", "category": "Adjective" },
    { "id": 96, "english": "Goal", "georgian": "მიზანი", "category": "Noun" },
    { "id": 97, "english": "Gradual", "georgian": "თანდათანობითი", "category": "Adjective" },
    { "id": 98, "english": "Guarantee", "georgian": "გარანტია", "category": "Noun/Verb" },
    { "id": 99, "english": "Guidance", "georgian": "ხელმძღვანელობა", "category": "Noun" },
    { "id": 100, "english": "Hierarchy", "georgian": "იერარქია", "category": "Noun" },
    { "id": 101, "english": "Ideal", "georgian": "იდეალური", "category": "Adjective" },
    { "id": 102, "english": "Identical", "georgian": "იდენტური", "category": "Adjective" },
    { "id": 103, "english": "Ignorance", "georgian": "უცოდინრობა", "category": "Noun" },
    { "id": 104, "english": "Illusion", "georgian": "ილუზია", "category": "Noun" },
    { "id": 105, "english": "Imitation", "georgian": "იმიტაცია", "category": "Noun" },
    { "id": 106, "english": "Impact", "georgian": "ზეგავლენა", "category": "Noun/Verb" },
    { "id": 107, "english": "Implementation", "georgian": "განხორციელება", "category": "Noun" },
    { "id": 108, "english": "Implication", "georgian": "მინიშნება / შედეგი", "category": "Noun" },
    { "id": 109, "english": "Impose", "georgian": "დაკისრება / თავზე მოხვევა", "category": "Verb" },
    { "id": 110, "english": "Inadequate", "georgian": "არაადეკვატური / არასაკმარისი", "category": "Adjective" },
    { "id": 111, "english": "Incredible", "georgian": "დაუჯერებელი", "category": "Adjective" },
    { "id": 112, "english": "Indication", "georgian": "მინიშნება", "category": "Noun" },
    { "id": 113, "english": "Inevitably", "georgian": "გარდაუვალად", "category": "Adverb" },
    { "id": 114, "english": "Inference", "georgian": "დასკვნა", "category": "Noun" },
    { "id": 115, "english": "Infrastructure", "georgian": "ინფრასტრუქტურა", "category": "Noun" },
    { "id": 116, "english": "Inhibition", "georgian": "შეზღუდვა / დათრგუნვა", "category": "Noun" },
    { "id": 117, "english": "Initiative", "georgian": "ინიციატივა", "category": "Noun" },
    { "id": 118, "english": "Innovation", "georgian": "ინოვაცია", "category": "Noun" },
    { "id": 119, "english": "Insight", "georgian": "ხედვა / წვდომა", "category": "Noun" },
    { "id": 120, "english": "Inspiration", "georgian": "შთაგონება", "category": "Noun" },
    { "id": 121, "english": "Installation", "georgian": "ინსტალაცია", "category": "Noun" },
    { "id": 122, "english": "Instance", "georgian": "მაგალითი", "category": "Noun" },
    { "id": 123, "english": "Institutional", "georgian": "ინსტიტუციური", "category": "Adjective" },
    { "id": 124, "english": "Instruction", "georgian": "ინსტრუქცია", "category": "Noun" },
    { "id": 125, "english": "Integrate", "georgian": "ინტეგრირება", "category": "Verb" },
    { "id": 126, "english": "Integrity", "georgian": "მთლიანობა / კეთილსინდისიერება", "category": "Noun" },
    { "id": 127, "english": "Intellectual", "georgian": "ინტელექტუალური", "category": "Adjective" },
    { "id": 128, "english": "Intensity", "georgian": "ინტენსივობა", "category": "Noun" },
    { "id": 129, "english": "Interaction", "georgian": "ინტერაქცია", "category": "Noun" },
    { "id": 130, "english": "Interference", "georgian": "ჩარევა", "category": "Noun" },
    { "id": 131, "english": "Intermediate", "georgian": "საშუალო", "category": "Adjective" },
    { "id": 132, "english": "Internal", "georgian": "შიდა", "category": "Adjective" },
    { "id": 133, "english": "Interpretation", "georgian": "ინტერპრეტაცია", "category": "Noun" },
    { "id": 134, "english": "Intervention", "georgian": "ინტერვენცია / ჩარევა", "category": "Noun" },
    { "id": 135, "english": "Intrinsic", "georgian": "შინაგანი / არსებითი", "category": "Adjective" },
    { "id": 136, "english": "Investment", "georgian": "ინვესტიცია", "category": "Noun" },
    { "id": 137, "english": "Invoke", "georgian": "გამოწვევა / მოხმობა", "category": "Verb" },
    { "id": 138, "english": "Irrelevant", "georgian": "არარელევანტური", "category": "Adjective" },
    { "id": 139, "english": "Isolation", "georgian": "იზოლაცია", "category": "Noun" },
    { "id": 140, "english": "Justification", "georgian": "გამართლება", "category": "Noun" },
    { "id": 141, "english": "Liability", "georgian": "პასუხისმგებლობა / ვალდებულება", "category": "Noun" },
    { "id": 142, "english": "Liberal", "georgian": "ლიბერალური", "category": "Adjective" },
    { "id": 143, "english": "Literally", "georgian": "სიტყვასიტყვით", "category": "Adverb" },
    { "id": 144, "english": "Logical", "georgian": "ლოგიკური", "category": "Adjective" },
    { "id": 145, "english": "Maintenance", "georgian": "შენარჩუნება / ტექნიკური მომსახურება", "category": "Noun" },
    { "id": 146, "english": "Manipulation", "georgian": "მანიპულაცია", "category": "Noun" },
    { "id": 147, "english": "Marginal", "georgian": "მარგინალური / მცირე", "category": "Adjective" },
    { "id": 148, "english": "Mature", "georgian": "მოწიფული", "category": "Adjective" },
    { "id": 149, "english": "Mediation", "georgian": "მედიაცია", "category": "Noun" },
    { "id": 150, "english": "Mental", "georgian": "მენტალური", "category": "Adjective" },
    { "id": 151, "english": "Migration", "georgian": "მიგრაცია", "category": "Noun" },
    { "id": 152, "english": "Minimum", "georgian": "მინიმალური", "category": "Noun/Adjective" },
    { "id": 153, "english": "Modify", "georgian": "შეცვლა / მოდიფიცირება", "category": "Verb" },
    { "id": 154, "english": "Monitoring", "georgian": "მონიტორინგი", "category": "Noun" },
    { "id": 155, "english": "Motivation", "georgian": "მოტივაცია", "category": "Noun" },
    { "id": 156, "english": "Mutual", "georgian": "ორმხრივი / საერთო", "category": "Adjective" },
    { "id": 157, "english": "Negative", "georgian": "უარყოფითი", "category": "Adjective" },
    { "id": 158, "english": "Network", "georgian": "ქსელი", "category": "Noun" },
    { "id": 159, "english": "Neutral", "georgian": "ნეიტრალური", "category": "Adjective" },
    { "id": 160, "english": "Nevertheless", "georgian": "მიუხედავად ამისა", "category": "Adverb" },
    { "id": 161, "english": "Normalization", "georgian": "ნორმალიზაცია", "category": "Noun" },
    { "id": 162, "english": "Objective", "georgian": "ობიექტური / მიზანი", "category": "Adjective/Noun" },
    { "id": 163, "english": "Obligation", "georgian": "ვალდებულება", "category": "Noun" },
    { "id": 164, "english": "Obvious", "georgian": "აშკარა", "category": "Adjective" },
    { "id": 165, "english": "Occurrence", "georgian": "მოვლენა / შემთხვევა", "category": "Noun" },
    { "id": 166, "english": "Offset", "georgian": "გაწონასწორება / კომპენსირება", "category": "Verb" },
    { "id": 167, "english": "Ongoing", "georgian": "მიმდინარე", "category": "Adjective" },
    { "id": 168, "english": "Opposition", "georgian": "ოპოზიცია / წინააღმდეგობა", "category": "Noun" },
    { "id": 169, "english": "Option", "georgian": "არჩევანი", "category": "Noun" },
    { "id": 170, "english": "Orientation", "georgian": "ორიენტაცია", "category": "Noun" },
    { "id": 171, "english": "Outcome", "georgian": "შედეგი", "category": "Noun" },
    { "id": 172, "english": "Overall", "georgian": "საერთო / ჯამში", "category": "Adjective/Adverb" },
    { "id": 173, "english": "Overlap", "georgian": "გადაფარვა", "category": "Noun/Verb" },
    { "id": 174, "english": "Parallel", "georgian": "პარალელური", "category": "Adjective" },
    { "id": 175, "english": "Parameters", "georgian": "პარამეტრები", "category": "Noun" },
    { "id": 176, "english": "Participation", "georgian": "მონაწილეობა", "category": "Noun" },
    { "id": 177, "english": "Passive", "georgian": "პასიური", "category": "Adjective" },
    { "id": 178, "english": "Perception", "georgian": "აღქმა", "category": "Noun" },
    { "id": 179, "english": "Perspective", "georgian": "პერსპექტივა", "category": "Noun" },
    { "id": 180, "english": "Physical", "georgian": "ფიზიკური", "category": "Adjective" },
    { "id": 181, "english": "Potential", "georgian": "პოტენციური", "category": "Adjective/Noun" },
    { "id": 182, "english": "Practitioner", "georgian": "პრაქტიკოსი", "category": "Noun" },
    { "id": 183, "english": "Preceding", "georgian": "წინა / უწინდელი", "category": "Adjective" },
    { "id": 184, "english": "Precise", "georgian": "ზუსტი", "category": "Adjective" },
    { "id": 185, "english": "Prediction", "georgian": "პროგნოზი", "category": "Noun" },
    { "id": 186, "english": "Presumption", "georgian": "ვარაუდი / პრეზუმფცია", "category": "Noun" },
    { "id": 187, "english": "Primary", "georgian": "პირველადი", "category": "Adjective" },
    { "id": 188, "english": "Principle", "georgian": "პრინციპი", "category": "Noun" },
    { "id": 189, "english": "Priority", "georgian": "პრიორიტეტი", "category": "Noun" },
    { "id": 190, "english": "Procedure", "georgian": "პროცედურა", "category": "Noun" },
    { "id": 191, "english": "Professional", "georgian": "პროფესიონალი", "category": "Noun/Adjective" },
    { "id": 192, "english": "Proportion", "georgian": "პროპორცია", "category": "Noun" },
    { "id": 193, "english": "Prospect", "georgian": "პერსპექტივა", "category": "Noun" },
    { "id": 194, "english": "Protocol", "georgian": "პროტოკოლი", "category": "Noun" },
    { "id": 195, "english": "Psychology", "georgian": "ფსიქოლოგია", "category": "Noun" },
    { "id": 196, "english": "Publication", "georgian": "პუბლიკაცია / გამოცემა", "category": "Noun" },
    { "id": 197, "english": "Purchase", "georgian": "ყიდვა / შესყიდვა", "category": "Verb/Noun" },
    { "id": 198, "english": "Qualitative", "georgian": "თვისებრივი", "category": "Adjective" },
    { "id": 199, "english": "Quotation", "georgian": "ციტატა", "category": "Noun" },
    { "id": 200, "english": "Radical", "georgian": "რადიკალური", "category": "Adjective" }
];


export default function Home() {
    const speakEnglish = (text:any) => {
        // Cancel any speech currently playing
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 0.9; // Slightly slower for better learning

        // Optional: Pick a specific voice (like a natural-sounding one)
        const voices = window.speechSynthesis.getVoices();
        const ukVoice = voices.find(v => v.lang === 'en-GB' || v.lang === 'en-US');
        if (ukVoice) utterance.voice = ukVoice;

        window.speechSynthesis.speak(utterance);
    };


    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);

    const nextCard = () => {
        setIsFlipped(false);
        setCurrentIndex((prev) => (prev + 1) % flashcards.length);
    };

    const prevCard = () => {
        setIsFlipped(false);
        setCurrentIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
    };


  return (
    <div className="flex-row m-auto min-h-screen w-full items-center justify-center  font-sans dark:bg-black">
        <div className="flex flex-col items-center justify-center min-h-screen bg-black p-4">
            <h1 className="text-3xl font-bold mb-8 text-blue-600">English - Georgian Learner</h1>

            <div
                className="relative w-80 h-52 cursor-pointer perspective-1000"
                onClick={() => setIsFlipped(!isFlipped)}
            >
                <div className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>

                    {/* FRONT SIDE (English) */}
                    {/* Use 'inset-0' to make sure both sides align perfectly on top of each other */}
                    {/* FRONT SIDE (English) */}
                    <div className="absolute inset-0 w-full h-full backface-hidden bg-white border-2 border-blue-400 rounded-xl flex flex-col items-center justify-center shadow-lg">

                        {/* Speaker Button */}
                        <button
                            onClick={(e) => {
                                e.stopPropagation(); // Prevents the card from flipping when clicking the speaker
                                speakEnglish(flashcards[currentIndex].english);
                            }}
                            className="absolute top-4 right-4 p-2 rounded-full bg-blue-50 hover:bg-blue-100 transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                            </svg>
                        </button>

                        <span className="text-3xl font-bold text-gray-800">
    {flashcards[currentIndex].english}
  </span>
                        <p className="text-sm text-gray-400 mt-2">Click icon to hear</p>
                    </div>

                    {/* BACK SIDE (Georgian) */}
                    {/* 'rotate-y-180' here means this side starts "facing away" from the camera */}
                    <div className="absolute inset-0 w-full h-full backface-hidden bg-blue-500 text-white border-2 border-blue-400 rounded-xl flex flex-col items-center justify-center shadow-lg rotate-y-180">
      <span className="text-2xl font-bold">
        {flashcards[currentIndex].georgian}
      </span>
                    </div>

                </div>
            </div>

            {/* Controls */}
            <div className="flex gap-4 mt-10">
                <button onClick={prevCard} className="px-6 py-2 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition">
                    Back
                </button>
                <button onClick={nextCard} className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-500 transition">
                    Next Card
                </button>
            </div>

            <p className="mt-4 text-gray-500">
                Card {currentIndex + 1} of {flashcards.length}
            </p>
        </div>
    </div>
  );
}
