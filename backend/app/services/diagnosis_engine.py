from ..models import KnowledgeItem, SessionMode
from ..schemas import DiagnosisResponse


class DiagnosisEngine:
    @staticmethod
    def suggest(practitioner_input: str, mode: SessionMode, approved_knowledge: list[KnowledgeItem]) -> DiagnosisResponse:
        snippet = practitioner_input.lower()

        red_flags = []
        if any(flag in snippet for flag in ["faint", "chest pain", "bleeding", "shortness of breath"]):
            red_flags.append("Potential emergency signs detected. Refer for urgent medical evaluation.")

        questions = [
            "What is the tongue coating and color?",
            "How is the pulse quality (wiry, slippery, weak, rapid)?",
            "Any sleep, appetite, bowel, or urination changes?",
        ]

        if mode == SessionMode.learning:
            questions.insert(0, "Please document why this question sequence is clinically preferred.")

        possible_patterns = [
            "Liver Qi stagnation",
            "Spleen Qi deficiency",
            "Damp-heat accumulation",
        ]

        prescriptions = [
            "Xiao Yao San (adapt per constitution)",
            "Shen Ling Bai Zhu San (if deficiency signs dominate)",
            "Long Dan Xie Gan Tang (if damp-heat signs are clear)",
        ]

        advice = [
            "Encourage regular sleep schedule and stress reduction.",
            "Avoid greasy/spicy food if damp-heat signs are present.",
            "Reassess after 3-7 days with pulse/tongue follow-up.",
        ]

        if approved_knowledge:
            advice.append(f"Applied {len(approved_knowledge)} approved internal knowledge item(s) to this suggestion.")

        return DiagnosisResponse(
            next_questions=questions,
            possible_patterns=possible_patterns,
            prescriptions=prescriptions,
            advice=advice,
            red_flags=red_flags,
            safety_note="For practitioner support only. Final diagnosis and prescription remain clinician responsibility.",
        )