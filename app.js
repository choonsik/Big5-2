/* =============================================
   Big Five Personality Test - App Logic
   IPIP 50-item Big Five Factor Markers
   ============================================= */

// =============================================
// Question Data (IPIP 50-item, 10 per factor)
// =============================================
const questions = [
    // Interleaved: E, A, C, N, O pattern (groups of 5)
    // --- Group 1 ---
    { id: 1,  dim: 'E', dir: 1,  text: '나는 모임에서 분위기를 이끄는 편이다.' },
    { id: 2,  dim: 'A', dir: -1, text: '나는 다른 사람들에게 별로 관심이 없다.' },
    { id: 3,  dim: 'C', dir: 1,  text: '나는 항상 미리 준비하는 편이다.' },
    { id: 4,  dim: 'N', dir: 1,  text: '나는 스트레스를 쉽게 받는 편이다.' },
    { id: 5,  dim: 'O', dir: 1,  text: '나는 다양한 어휘를 사용하는 편이다.' },
    // --- Group 2 ---
    { id: 6,  dim: 'E', dir: -1, text: '나는 말이 별로 없는 편이다.' },
    { id: 7,  dim: 'A', dir: 1,  text: '나는 다른 사람들에게 관심을 가진다.' },
    { id: 8,  dim: 'C', dir: -1, text: '나는 물건을 제자리에 잘 놓지 않는다.' },
    { id: 9,  dim: 'N', dir: -1, text: '나는 대부분의 시간 동안 마음이 편안하다.' },
    { id: 10, dim: 'O', dir: -1, text: '나는 추상적인 개념을 이해하는 것이 어렵다.' },
    // --- Group 3 ---
    { id: 11, dim: 'E', dir: 1,  text: '나는 사람들과 함께 있을 때 편안함을 느낀다.' },
    { id: 12, dim: 'A', dir: -1, text: '나는 때때로 다른 사람에게 무례하게 행동한다.' },
    { id: 13, dim: 'C', dir: 1,  text: '나는 세부적인 것에 주의를 기울인다.' },
    { id: 14, dim: 'N', dir: 1,  text: '나는 여러 가지 일에 대해 걱정하는 편이다.' },
    { id: 15, dim: 'O', dir: 1,  text: '나는 생생한 상상력을 가지고 있다.' },
    // --- Group 4 ---
    { id: 16, dim: 'E', dir: -1, text: '나는 눈에 띄지 않게 뒤에 있는 것을 선호한다.' },
    { id: 17, dim: 'A', dir: 1,  text: '나는 다른 사람의 감정에 쉽게 공감한다.' },
    { id: 18, dim: 'C', dir: -1, text: '나는 일을 체계적으로 하지 못할 때가 많다.' },
    { id: 19, dim: 'N', dir: -1, text: '나는 쉽게 우울해지지 않는다.' },
    { id: 20, dim: 'O', dir: -1, text: '나는 추상적이거나 이론적인 것에 별로 관심이 없다.' },
    // --- Group 5 ---
    { id: 21, dim: 'E', dir: 1,  text: '나는 먼저 대화를 시작하는 편이다.' },
    { id: 22, dim: 'A', dir: -1, text: '나는 다른 사람의 문제에 별로 관심이 없다.' },
    { id: 23, dim: 'C', dir: 1,  text: '나는 해야 할 일을 미루지 않고 바로 한다.' },
    { id: 24, dim: 'N', dir: 1,  text: '나는 사소한 일에도 쉽게 마음이 흔들린다.' },
    { id: 25, dim: 'O', dir: 1,  text: '나는 뛰어난 아이디어를 잘 떠올린다.' },
    // --- Group 6 ---
    { id: 26, dim: 'E', dir: -1, text: '나는 대화에서 할 말이 별로 없다.' },
    { id: 27, dim: 'A', dir: 1,  text: '나는 마음이 여린 편이다.' },
    { id: 28, dim: 'C', dir: -1, text: '나는 정리정돈을 잘 하지 않는 편이다.' },
    { id: 29, dim: 'N', dir: 1,  text: '나는 쉽게 기분이 상하는 편이다.' },
    { id: 30, dim: 'O', dir: -1, text: '나는 상상력이 풍부하지 않은 편이다.' },
    // --- Group 7 ---
    { id: 31, dim: 'E', dir: 1,  text: '나는 모임에서 다양한 사람들과 대화를 나눈다.' },
    { id: 32, dim: 'A', dir: -1, text: '나는 주위 사람들에게 별로 신경 쓰지 않는다.' },
    { id: 33, dim: 'C', dir: 1,  text: '나는 정돈되고 체계적인 것을 좋아한다.' },
    { id: 34, dim: 'N', dir: 1,  text: '나는 기분 변화가 심한 편이다.' },
    { id: 35, dim: 'O', dir: 1,  text: '나는 새로운 것을 빠르게 이해하는 편이다.' },
    // --- Group 8 ---
    { id: 36, dim: 'E', dir: -1, text: '나는 다른 사람들의 관심을 끄는 것을 좋아하지 않는다.' },
    { id: 37, dim: 'A', dir: 1,  text: '나는 다른 사람들을 위해 기꺼이 시간을 쓴다.' },
    { id: 38, dim: 'C', dir: -1, text: '나는 맡은 책임을 소홀히 할 때가 있다.' },
    { id: 39, dim: 'N', dir: 1,  text: '나는 감정의 기복이 큰 편이다.' },
    { id: 40, dim: 'O', dir: 1,  text: '나는 정교한 표현을 사용하는 편이다.' },
    // --- Group 9 ---
    { id: 41, dim: 'E', dir: 1,  text: '나는 주목받는 상황이 불편하지 않다.' },
    { id: 42, dim: 'A', dir: 1,  text: '나는 주변 사람들의 기분을 잘 감지한다.' },
    { id: 43, dim: 'C', dir: 1,  text: '나는 계획이나 일정에 따라 생활한다.' },
    { id: 44, dim: 'N', dir: 1,  text: '나는 쉽게 짜증이 나는 편이다.' },
    { id: 45, dim: 'O', dir: 1,  text: '나는 깊이 사색하는 시간을 즐긴다.' },
    // --- Group 10 ---
    { id: 46, dim: 'E', dir: -1, text: '나는 낯선 사람들 앞에서 말이 없어진다.' },
    { id: 47, dim: 'A', dir: 1,  text: '나는 사람들이 편안함을 느끼게 해준다.' },
    { id: 48, dim: 'C', dir: 1,  text: '나는 맡은 일을 꼼꼼하게 처리한다.' },
    { id: 49, dim: 'N', dir: 1,  text: '나는 종종 우울한 기분을 느낀다.' },
    { id: 50, dim: 'O', dir: 1,  text: '나는 항상 새로운 아이디어로 가득하다.' },
];

// =============================================
// Dimension Metadata
// =============================================
const dimensionMeta = {
    O: {
        name: '개방성',
        eng: 'Openness to Experience',
        icon: '🎨',
        color: '#A855F7',
        gradient: 'linear-gradient(135deg, #A855F7, #7C3AED)',
        glowColor: 'rgba(168, 85, 247, 0.3)',
        borderColor: 'rgba(168, 85, 247, 0.3)',
        bgColor: 'rgba(168, 85, 247, 0.1)',
    },
    C: {
        name: '성실성',
        eng: 'Conscientiousness',
        icon: '📋',
        color: '#3B82F6',
        gradient: 'linear-gradient(135deg, #3B82F6, #2563EB)',
        glowColor: 'rgba(59, 130, 246, 0.3)',
        borderColor: 'rgba(59, 130, 246, 0.3)',
        bgColor: 'rgba(59, 130, 246, 0.1)',
    },
    E: {
        name: '외향성',
        eng: 'Extraversion',
        icon: '⚡',
        color: '#F59E0B',
        gradient: 'linear-gradient(135deg, #F59E0B, #D97706)',
        glowColor: 'rgba(245, 158, 11, 0.3)',
        borderColor: 'rgba(245, 158, 11, 0.3)',
        bgColor: 'rgba(245, 158, 11, 0.1)',
    },
    A: {
        name: '친화성',
        eng: 'Agreeableness',
        icon: '🤝',
        color: '#10B981',
        gradient: 'linear-gradient(135deg, #10B981, #059669)',
        glowColor: 'rgba(16, 185, 129, 0.3)',
        borderColor: 'rgba(16, 185, 129, 0.3)',
        bgColor: 'rgba(16, 185, 129, 0.1)',
    },
    N: {
        name: '신경성',
        eng: 'Neuroticism',
        icon: '💭',
        color: '#EF4444',
        gradient: 'linear-gradient(135deg, #EF4444, #DC2626)',
        glowColor: 'rgba(239, 68, 68, 0.3)',
        borderColor: 'rgba(239, 68, 68, 0.3)',
        bgColor: 'rgba(239, 68, 68, 0.1)',
    },
};

// =============================================
// Result Descriptions (3 tiers per dimension)
// =============================================
const resultDescriptions = {
    O: {
        high: {
            level: '높음',
            traits: ['창의적', '호기심 강한', '상상력 풍부한', '예술적', '개방적'],
            description: '새로운 경험과 아이디어에 매우 개방적인 성향입니다. 풍부한 상상력과 창의성을 가지고 있으며, 지적 호기심이 강합니다. 예술적 감수성이 높고 다양한 관점을 기꺼이 수용합니다. 혁신적인 사고를 통해 기존의 틀을 넘어서는 것을 즐기며, 새로운 문화와 경험을 적극적으로 탐색합니다.',
            strengths: ['뛰어난 창의적 사고력과 문제 해결 능력', '다양한 관점을 이해하고 수용하는 유연한 사고'],
            growth: ['때로는 현실적인 제약을 고려한 판단 연습이 도움이 될 수 있습니다', '너무 많은 아이디어 사이에서 집중력을 유지하는 것이 성장의 기회입니다'],
        },
        medium: {
            level: '보통',
            traits: ['균형적', '실용적 창의성', '선택적 호기심'],
            description: '새로운 경험에 대해 적절한 균형감을 보입니다. 필요에 따라 창의적으로 사고할 수 있으면서도 현실적인 접근을 유지합니다. 관심 있는 분야에서는 탐구적이지만, 무분별하게 새로운 것을 추구하지는 않습니다.',
            strengths: ['상황에 맞게 창의성과 현실성 사이에서 균형을 유지하는 능력', '필요한 영역에 선택적으로 호기심을 발휘하는 효율성'],
            growth: ['관심 영역을 조금씩 확장해보면 새로운 발견을 할 수 있습니다', '다양한 문화적, 예술적 경험에 노출되어 보세요'],
        },
        low: {
            level: '낮음',
            traits: ['실용적', '전통적', '안정 지향적', '구체적'],
            description: '실용적이고 현실적인 사고를 선호하는 성향입니다. 검증된 방법과 전통적인 접근 방식을 중요하게 여기며, 안정적이고 예측 가능한 것을 선호합니다. 구체적이고 사실적인 정보를 바탕으로 판단하며, 급격한 변화보다는 점진적인 개선을 추구합니다.',
            strengths: ['실용적이고 현실적인 판단 능력', '검증된 방법에 대한 신뢰와 일관성 있는 접근'],
            growth: ['가끔 새로운 방식을 시도해 보면 생각지 못한 통찰을 얻을 수 있습니다', '창의적인 취미 활동이 사고의 유연성을 높이는 데 도움이 됩니다'],
        },
    },
    C: {
        high: {
            level: '높음',
            traits: ['체계적', '목표 지향적', '자기 규율적', '책임감 있는', '꼼꼼한'],
            description: '매우 체계적이고 조직적인 성향입니다. 강한 목표 의식과 자기 규율을 가지고 있으며, 계획에 따라 일을 효율적으로 처리합니다. 책임감이 강하고 맡은 일을 끝까지 완수하려는 의지가 뚜렷합니다. 세부사항에 주의를 기울이며, 높은 수준의 성과를 추구합니다.',
            strengths: ['뛰어난 계획 수립 및 실행 능력', '높은 신뢰도와 책임감으로 주위의 신뢰를 받음'],
            growth: ['과도한 완벽주의가 스트레스의 원인이 될 수 있으니 유연성을 기를 필요가 있습니다', '때로는 계획을 벗어난 자발적 행동도 긍정적인 결과를 가져올 수 있습니다'],
        },
        medium: {
            level: '보통',
            traits: ['적응적', '상황별 계획적', '적절한 유연성'],
            description: '상황에 따라 체계적으로 또는 유연하게 대처할 수 있습니다. 중요한 일에서는 계획적으로 접근하면서도, 일상적인 부분에서는 자연스럽게 흘러가는 것을 허용합니다. 필요에 따라 자기 규율을 발휘할 수 있는 균형 잡힌 성향입니다.',
            strengths: ['상황에 따른 유연한 대처 능력', '계획성과 자발성의 적절한 균형'],
            growth: ['장기적 목표를 설정하고 구체적인 계획을 세워보면 성과가 더 높아질 수 있습니다', '일상의 작은 루틴을 만들어 생산성을 높여보세요'],
        },
        low: {
            level: '낮음',
            traits: ['자유로운', '즉흥적', '유연한', '비구조적'],
            description: '자유롭고 유연한 접근 방식을 선호하는 성향입니다. 엄격한 규칙이나 계획보다는 즉흥적인 대응을 편안하게 느낍니다. 창의적이고 자발적인 행동을 즐기지만, 때로 정리정돈이나 시간 관리에서 어려움을 겪을 수 있습니다.',
            strengths: ['높은 적응력과 유연한 사고', '즉흥적 상황에서의 편안한 대처 능력'],
            growth: ['간단한 할 일 목록이나 체크리스트를 활용하면 일의 효율이 크게 향상될 수 있습니다', '작은 습관부터 시작하여 점진적으로 자기 관리 능력을 키워보세요'],
        },
    },
    E: {
        high: {
            level: '높음',
            traits: ['사교적', '활력 넘치는', '적극적', '열정적', '리더십'],
            description: '사교적이고 활기찬 성향으로 사람들과의 상호작용에서 에너지를 얻습니다. 자연스럽게 대화를 이끌고 모임에서 활발하게 활동합니다. 긍정적인 감정을 자주 경험하며, 새로운 사람을 만나는 것을 즐깁니다. 리더십을 발휘하는 것에 편안함을 느끼며, 주목받는 것을 두려워하지 않습니다.',
            strengths: ['뛰어난 대인관계 구축 능력과 사회적 네트워킹', '팀을 활기차게 만들고 분위기를 이끄는 리더십'],
            growth: ['혼자만의 시간을 통한 깊은 성찰도 중요한 성장의 기회입니다', '경청하는 기술을 더 발전시키면 대인관계의 질이 더욱 높아질 수 있습니다'],
        },
        medium: {
            level: '보통',
            traits: ['상황적 사교성', '적응적', '균형적 에너지'],
            description: '상황에 따라 사교적이거나 조용한 모습을 자연스럽게 오갈 수 있습니다. 사회적 활동을 즐기면서도 혼자만의 시간이 필요한 균형 잡힌 성향입니다. 편안한 그룹에서는 활발하게 활동하지만, 낯선 환경에서는 다소 조심스러울 수 있습니다.',
            strengths: ['사회적 상호작용과 개인적 시간 사이의 건강한 균형', '다양한 사회적 상황에 유연하게 적응하는 능력'],
            growth: ['사회적 활동과 개인 시간의 균형을 의식적으로 관리해 보세요', '새로운 사회적 상황에 조금 더 적극적으로 도전해 보면 좋겠습니다'],
        },
        low: {
            level: '낮음',
            traits: ['내성적', '독립적', '조용한', '사려 깊은', '집중력 있는'],
            description: '조용하고 내향적인 성향으로 혼자만의 시간이나 소수의 가까운 관계에서 에너지를 충전합니다. 깊이 있는 사고와 집중력이 뛰어나며, 관찰력이 좋습니다. 넓은 사회적 네트워크보다는 소수의 깊은 관계를 선호하며, 독립적으로 일하는 것에 편안함을 느낍니다.',
            strengths: ['깊은 사고와 집중력을 요하는 작업에서의 탁월한 성과', '진정성 있는 깊은 인간관계 형성 능력'],
            growth: ['가끔씩 편안한 범위를 넘어 새로운 사람들과의 교류를 시도해 보세요', '자신의 생각과 아이디어를 표현하는 연습이 도움이 될 수 있습니다'],
        },
    },
    A: {
        high: {
            level: '높음',
            traits: ['협조적', '공감 능력', '이타적', '친절한', '배려하는'],
            description: '타인에 대한 깊은 공감과 배려심을 가진 성향입니다. 협조적이며 조화로운 관계를 중요하게 생각합니다. 다른 사람의 감정과 필요에 민감하게 반응하며, 갈등보다는 협력을 선호합니다. 이타적인 행동을 자연스럽게 하며, 주위 사람들에게 따뜻함과 안정감을 제공합니다.',
            strengths: ['뛰어난 공감 능력과 대인관계 조화 유지', '팀워크와 협력적 환경에서의 탁월한 역할 수행'],
            growth: ['지나친 타인 배려가 자기 자신의 필요를 무시하게 될 수 있으니 건강한 경계 설정이 중요합니다', '필요할 때 자신의 의견을 assertive하게 표현하는 연습이 도움이 됩니다'],
        },
        medium: {
            level: '보통',
            traits: ['상황적 협조', '균형적 공감', '합리적 배려'],
            description: '타인에 대한 적절한 관심과 자기 주장 사이에서 균형을 유지합니다. 상황에 따라 협조적이거나 자신의 입장을 분명히 할 수 있는 유연성을 가지고 있습니다. 공정함과 상호 존중을 중요하게 여기며, 무조건적인 양보보다는 합리적인 타협을 추구합니다.',
            strengths: ['자기 주장과 타인 배려 사이의 건강한 균형', '상황에 따른 합리적 판단 능력'],
            growth: ['의식적으로 경청하고 공감을 표현하는 연습이 관계를 더 깊게 만들 수 있습니다', '다른 사람의 관점에서 상황을 바라보는 연습을 해보세요'],
        },
        low: {
            level: '낮음',
            traits: ['독립적', '직설적', '경쟁적', '분석적', '객관적'],
            description: '독립적이고 분석적인 성향으로 감정보다는 논리와 객관성을 중시합니다. 자신의 의견을 직설적으로 표현하며, 갈등 상황에서도 자신의 입장을 분명히 합니다. 경쟁적인 환경에서 동기부여를 받으며, 감정적 요소보다는 결과와 효율성에 초점을 맞춥니다.',
            strengths: ['객관적이고 논리적인 의사결정 능력', '어려운 상황에서도 흔들리지 않는 강한 주관과 독립성'],
            growth: ['타인의 감정과 관점에 더 관심을 기울이면 관계의 질이 높아질 수 있습니다', '협력이 필요한 상황에서 유연한 자세를 취해보세요'],
        },
    },
    N: {
        high: {
            level: '높음',
            traits: ['감수성 예민', '정서적 민감', '걱정이 많은', '감정적'],
            description: '감정적으로 민감하고 섬세한 성향입니다. 스트레스에 대한 반응이 강하며, 걱정과 불안을 자주 경험할 수 있습니다. 감정의 변화 폭이 크고, 부정적인 감정을 더 강렬하게 느끼는 경향이 있습니다. 하지만 이러한 감수성은 예술적 표현과 타인의 고통에 대한 깊은 이해로 이어질 수도 있습니다.',
            strengths: ['높은 감수성을 통한 섬세한 관찰력과 직관', '감정적 깊이를 활용한 예술적, 창의적 표현 능력'],
            growth: ['마음 챙김(mindfulness)이나 명상 등 스트레스 관리 기법을 익혀보세요', '부정적 사고 패턴을 인식하고 건설적인 방향으로 전환하는 연습이 도움이 됩니다'],
        },
        medium: {
            level: '보통',
            traits: ['적절한 감정 반응', '일반적 스트레스 수준', '균형적 정서'],
            description: '정서적으로 적절한 반응을 보이는 균형 잡힌 성향입니다. 스트레스 상황에서 불안을 느끼지만 대체로 잘 대처할 수 있습니다. 감정의 기복이 있지만 극단적이지 않으며, 일상적인 상황에서는 비교적 안정적으로 기능합니다.',
            strengths: ['상황에 적절한 감정적 반응 능력', '스트레스를 느끼면서도 기능을 유지하는 회복탄력성'],
            growth: ['규칙적인 운동과 충분한 수면이 정서적 안정에 큰 도움이 됩니다', '자신만의 스트레스 해소법을 개발하고 정기적으로 실천해 보세요'],
        },
        low: {
            level: '낮음',
            traits: ['정서적 안정', '차분한', '회복력 강한', '느긋한', '침착한'],
            description: '정서적으로 매우 안정적이고 차분한 성향입니다. 스트레스 상황에서도 평정심을 유지하며, 감정에 휘둘리지 않고 이성적으로 판단합니다. 걱정이나 불안이 적고, 감정의 기복이 크지 않습니다. 위기 상황에서도 침착하게 대응할 수 있는 높은 심리적 회복력을 보입니다.',
            strengths: ['높은 감정 조절 능력과 심리적 안정성', '스트레스 상황에서의 뛰어난 대처 능력과 침착함'],
            growth: ['자신의 감정을 무시하지 않고 적절히 표현하는 것도 중요합니다', '타인의 감정적 어려움에 대한 이해와 공감을 의식적으로 표현해 보세요'],
        },
    },
};

// =============================================
// State
// =============================================
let currentQuestion = 0;
let answers = new Array(questions.length).fill(null);
let scores = {};
let animationDirection = 'forward';

// =============================================
// Screen Management
// =============================================
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const screen = document.getElementById(screenId);
    screen.classList.add('active');
    window.scrollTo(0, 0);
}

// =============================================
// Intro → Test
// =============================================
function startTest() {
    currentQuestion = 0;
    answers = new Array(questions.length).fill(null);
    showScreen('test-screen');
    renderQuestion();
}

// =============================================
// Question Rendering
// =============================================
function renderQuestion() {
    const q = questions[currentQuestion];
    const card = document.getElementById('question-card');
    const questionNum = document.getElementById('question-number');
    const questionText = document.getElementById('question-text');

    questionNum.textContent = `Q${currentQuestion + 1}`;
    questionText.textContent = q.text;

    // Progress - count answered questions for accurate percentage
    const answeredCount = answers.filter(a => a !== null).length;
    const pct = Math.round((answeredCount / questions.length) * 100);
    document.getElementById('progress-text').textContent = `${currentQuestion + 1} / ${questions.length}`;
    document.getElementById('progress-percent').textContent = `${pct}%`;
    document.getElementById('progress-fill').style.width = `${pct}%`;

    // Dimension indicator
    const meta = dimensionMeta[q.dim];
    const indicator = document.getElementById('dimension-indicator');
    indicator.textContent = `${meta.icon} ${meta.name} (${meta.eng}) 영역`;
    indicator.style.color = meta.color;

    // Likert selection restore
    const likertBtns = document.querySelectorAll('.likert-btn');
    likertBtns.forEach(btn => {
        btn.classList.remove('selected');
        if (answers[currentQuestion] !== null && parseInt(btn.dataset.value) === answers[currentQuestion]) {
            btn.classList.add('selected');
        }
    });

    // Navigation state
    document.getElementById('prev-btn').disabled = currentQuestion === 0;

    const nextBtn = document.getElementById('next-btn');
    if (currentQuestion === questions.length - 1) {
        nextBtn.querySelector('span').textContent = '✨ 결과 보기';
        nextBtn.disabled = answers[currentQuestion] === null;
        nextBtn.classList.add('btn-result');
    } else {
        nextBtn.querySelector('span').textContent = '다음';
        nextBtn.disabled = answers[currentQuestion] === null;
        nextBtn.classList.remove('btn-result');
    }

    // Hide completion banner when not on last answered question
    const banner = document.getElementById('completion-banner');
    if (banner) {
        banner.style.display = (currentQuestion === questions.length - 1 && answers[currentQuestion] !== null) ? 'block' : 'none';
    }
}

// =============================================
// Answer Selection
// =============================================
function selectAnswer(value) {
    answers[currentQuestion] = value;

    const likertBtns = document.querySelectorAll('.likert-btn');
    likertBtns.forEach(btn => {
        btn.classList.remove('selected');
        if (parseInt(btn.dataset.value) === value) {
            btn.classList.add('selected');
        }
    });

    // Update progress immediately
    const answeredCount = answers.filter(a => a !== null).length;
    const pct = Math.round((answeredCount / questions.length) * 100);
    document.getElementById('progress-percent').textContent = `${pct}%`;
    document.getElementById('progress-fill').style.width = `${pct}%`;

    // Enable next button
    const nextBtn = document.getElementById('next-btn');
    nextBtn.disabled = false;

    // Last question: show completion state
    if (currentQuestion === questions.length - 1) {
        nextBtn.classList.add('btn-result');
        showCompletionBanner();
        return; // Don't auto-advance, let user click "결과 보기"
    }

    // Auto-advance after a short delay
    setTimeout(() => {
        nextQuestion();
    }, 300);
}

function showCompletionBanner() {
    let banner = document.getElementById('completion-banner');
    if (!banner) {
        banner = document.createElement('div');
        banner.id = 'completion-banner';
        banner.className = 'completion-banner';
        banner.innerHTML = `
            <div class="completion-icon">🎉</div>
            <div class="completion-text">모든 문항에 응답하셨습니다!</div>
            <div class="completion-sub">아래 <strong>결과 보기</strong> 버튼을 눌러 분석 결과를 확인하세요.</div>
        `;
        const navSection = document.querySelector('.nav-section');
        navSection.parentNode.insertBefore(banner, navSection);
    }
    banner.style.display = 'block';
    // Trigger animation
    banner.classList.remove('show');
    requestAnimationFrame(() => banner.classList.add('show'));
}

// =============================================
// Navigation
// =============================================
function nextQuestion() {
    if (answers[currentQuestion] === null) return;

    if (currentQuestion === questions.length - 1) {
        calculateScores();
        showScreen('result-screen');
        renderResults();
        return;
    }

    animationDirection = 'forward';
    animateTransition('forward', () => {
        currentQuestion++;
        renderQuestion();
    });
}

function prevQuestion() {
    if (currentQuestion === 0) return;

    animationDirection = 'backward';
    animateTransition('backward', () => {
        currentQuestion--;
        renderQuestion();
    });
}

function animateTransition(direction, callback) {
    const card = document.getElementById('question-card');
    const outClass = direction === 'forward' ? 'slide-out-left' : 'slide-out-right';
    const inClass = direction === 'forward' ? 'slide-in-right' : 'slide-in-left';

    card.classList.add(outClass);

    setTimeout(() => {
        card.classList.remove(outClass);
        callback();
        card.classList.add(inClass);

        setTimeout(() => {
            card.classList.remove(inClass);
        }, 300);
    }, 250);
}

// =============================================
// Score Calculation
// =============================================
function calculateScores() {
    const dimScores = { O: [], C: [], E: [], A: [], N: [] };

    questions.forEach((q, i) => {
        let rawAnswer = answers[i];
        // Reverse scoring for negatively-keyed items
        let score = q.dir === -1 ? (6 - rawAnswer) : rawAnswer;
        dimScores[q.dim].push(score);
    });

    scores = {};
    for (const dim in dimScores) {
        const items = dimScores[dim];
        const mean = items.reduce((a, b) => a + b, 0) / items.length;
        // Convert to 0-100 scale: (mean - 1) / 4 * 100
        scores[dim] = Math.round(((mean - 1) / 4) * 100);
    }
}

// =============================================
// Result Rendering
// =============================================
function renderResults() {
    renderProfileSummary();
    renderRadarChart();
    renderDimensionCards();
    renderOverallAnalysis();
    renderStrengthsAndGrowth();
}

function getLevel(score) {
    if (score >= 67) return 'high';
    if (score >= 34) return 'medium';
    return 'low';
}

function getLevelKo(level) {
    if (level === 'high') return '높음';
    if (level === 'medium') return '보통';
    return '낮음';
}

// =============================================
// Profile Summary
// =============================================
function renderProfileSummary() {
    const dimOrder = ['O', 'C', 'E', 'A', 'N'];
    const sorted = [...dimOrder].sort((a, b) => scores[b] - scores[a]);
    const top1 = dimensionMeta[sorted[0]];
    const top2 = dimensionMeta[sorted[1]];

    const summaryEl = document.getElementById('result-profile-summary');
    summaryEl.textContent = `당신은 ${top1.name}과(와) ${top2.name}이(가) 두드러지는 성격 프로필을 보여주고 있습니다. 각 차원의 세부 분석 결과를 확인해 보세요.`;
}

// =============================================
// Radar Chart
// =============================================
function renderRadarChart() {
    const canvas = document.getElementById('radar-chart');
    const dpr = window.devicePixelRatio || 1;

    // Responsive sizing
    const isMobile = window.innerWidth < 480;
    const isTablet = window.innerWidth < 768;
    const displaySize = isMobile ? 280 : isTablet ? 340 : 440;

    canvas.style.width = displaySize + 'px';
    canvas.style.height = displaySize + 'px';
    canvas.width = displaySize * dpr;
    canvas.height = displaySize * dpr;

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    const centerX = displaySize / 2;
    const centerY = displaySize / 2;
    const radius = displaySize / 2 - (isMobile ? 50 : 65);
    const dims = 5;
    const angleStep = (Math.PI * 2) / dims;
    const startAngle = -Math.PI / 2;

    // Draw grid pentagons
    for (let level = 1; level <= 5; level++) {
        const r = (radius * level) / 5;
        ctx.beginPath();
        for (let i = 0; i <= dims; i++) {
            const angle = startAngle + angleStep * i;
            const x = centerX + r * Math.cos(angle);
            const y = centerY + r * Math.sin(angle);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(255, 255, 255, ${level === 5 ? 0.12 : 0.06})`;
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    // Draw axes
    for (let i = 0; i < dims; i++) {
        const angle = startAngle + angleStep * i;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(centerX + radius * Math.cos(angle), centerY + radius * Math.sin(angle));
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    // Dimension order: O, C, E, A, N (matching the pentagon points)
    const dimOrder = ['O', 'C', 'E', 'A', 'N'];
    const values = dimOrder.map(d => scores[d] / 100);

    // Animate the data polygon
    animateRadarData(ctx, canvas, centerX, centerY, radius, dims, angleStep, startAngle, dimOrder, values, displaySize);

    // Draw labels (immediately)
    const labelFontSize = isMobile ? 11 : 13;
    ctx.font = `600 ${labelFontSize}px 'Noto Sans KR', 'Inter', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const dimLabels = dimOrder.map(d => dimensionMeta[d]);
    for (let i = 0; i < dims; i++) {
        const angle = startAngle + angleStep * i;
        const labelR = radius + (isMobile ? 30 : 40);
        const x = centerX + labelR * Math.cos(angle);
        const y = centerY + labelR * Math.sin(angle);

        ctx.fillStyle = dimLabels[i].color;
        ctx.fillText(dimLabels[i].name, x, y - 8);

        ctx.font = `400 ${isMobile ? 9 : 10}px 'Inter', sans-serif`;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.fillText(`${scores[dimOrder[i]]}%`, x, y + 10);

        ctx.font = `600 ${labelFontSize}px 'Noto Sans KR', 'Inter', sans-serif`;
    }

    // Show canvas
    setTimeout(() => canvas.classList.add('visible'), 100);
}

function animateRadarData(ctx, canvas, centerX, centerY, radius, dims, angleStep, startAngle, dimOrder, targetValues, displaySize) {
    const duration = 1200;
    const startTime = performance.now();
    const dpr = window.devicePixelRatio || 1;

    function draw(progress) {
        // Clear only data area (redraw grid would be too expensive, just clear the data polygon)
        // Actually, let's just redraw the data polygon by clearing a clip region
        // For simplicity, redraw the whole chart
        ctx.save();

        // Clear the canvas center area (not labels)
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius + 5, 0, Math.PI * 2);
        ctx.clip();
        ctx.clearRect(0, 0, displaySize, displaySize);

        // Redraw grid
        for (let level = 1; level <= 5; level++) {
            const r = (radius * level) / 5;
            ctx.beginPath();
            for (let i = 0; i <= dims; i++) {
                const angle = startAngle + angleStep * i;
                const x = centerX + r * Math.cos(angle);
                const y = centerY + r * Math.sin(angle);
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.strokeStyle = `rgba(255, 255, 255, ${level === 5 ? 0.12 : 0.06})`;
            ctx.lineWidth = 1;
            ctx.stroke();
        }

        for (let i = 0; i < dims; i++) {
            const angle = startAngle + angleStep * i;
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.lineTo(centerX + radius * Math.cos(angle), centerY + radius * Math.sin(angle));
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
            ctx.lineWidth = 1;
            ctx.stroke();
        }

        // Percentage labels at grid levels
        const isMobile = displaySize < 300;
        if (!isMobile) {
            ctx.font = `400 9px 'Inter', sans-serif`;
            ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'bottom';
            for (let level = 1; level <= 5; level++) {
                const r = (radius * level) / 5;
                ctx.fillText(`${level * 20}`, centerX + 4, centerY - r - 2);
            }
        }

        // Draw animated data polygon
        const eased = easeOutCubic(progress);
        const currentValues = targetValues.map(v => v * eased);

        ctx.beginPath();
        for (let i = 0; i <= dims; i++) {
            const idx = i % dims;
            const angle = startAngle + angleStep * idx;
            const r = radius * currentValues[idx];
            const x = centerX + r * Math.cos(angle);
            const y = centerY + r * Math.sin(angle);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }

        // Fill gradient
        const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
        gradient.addColorStop(0, 'rgba(129, 140, 248, 0.25)');
        gradient.addColorStop(1, 'rgba(168, 85, 247, 0.08)');
        ctx.fillStyle = gradient;
        ctx.fill();

        // Stroke
        ctx.strokeStyle = 'rgba(129, 140, 248, 0.7)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Points
        for (let i = 0; i < dims; i++) {
            const angle = startAngle + angleStep * i;
            const r = radius * currentValues[i];
            const x = centerX + r * Math.cos(angle);
            const y = centerY + r * Math.sin(angle);

            // Glow
            ctx.beginPath();
            ctx.arc(x, y, 8, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(129, 140, 248, 0.2)';
            ctx.fill();

            // Point
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            const pointColor = dimensionMeta[dimOrder[i]].color;
            ctx.fillStyle = pointColor;
            ctx.fill();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
        }

        ctx.restore();
    }

    function animate(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        draw(progress);
        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    }

    requestAnimationFrame(animate);
}

function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
}

// =============================================
// Dimension Cards
// =============================================
function renderDimensionCards() {
    const grid = document.getElementById('dimensions-grid');
    grid.innerHTML = '';

    const dimOrder = ['O', 'C', 'E', 'A', 'N'];

    dimOrder.forEach((dim, index) => {
        const meta = dimensionMeta[dim];
        const score = scores[dim];
        const level = getLevel(score);
        const desc = resultDescriptions[dim][level];

        const card = document.createElement('div');
        card.className = 'dimension-card';
        card.style.setProperty('--dim-color', meta.color);
        card.style.setProperty('--dim-gradient', meta.gradient);
        card.style.setProperty('--dim-glow-color', meta.glowColor);
        card.style.setProperty('--dim-border-color', meta.borderColor);
        card.style.setProperty('--dim-bg-color', meta.bgColor);

        card.innerHTML = `
            <div class="dim-card-header">
                <div class="dim-card-title">
                    <div class="dim-card-icon" style="background: ${meta.bgColor}">${meta.icon}</div>
                    <div>
                        <div class="dim-card-name">${meta.name}</div>
                        <div class="dim-card-eng">${meta.eng}</div>
                    </div>
                </div>
                <div class="dim-card-score" style="color: ${meta.color}">${score}<small>%</small></div>
            </div>
            <div class="score-bar-wrapper">
                <div class="score-bar-bg">
                    <div class="score-bar-fill" style="--dim-gradient: ${meta.gradient}; --dim-glow-color: ${meta.glowColor}" data-score="${score}"></div>
                </div>
                <div class="score-bar-labels">
                    <span>0%</span>
                    <span>100%</span>
                </div>
            </div>
            <span class="level-badge ${level}">${getLevelKo(level)}</span>
            <div class="dim-traits">
                ${desc.traits.map(t => `<span class="trait-tag">${t}</span>`).join('')}
            </div>
            <p class="dim-description">${desc.description}</p>
        `;

        grid.appendChild(card);

        // Animate card in with delay
        setTimeout(() => {
            card.classList.add('visible');
        }, 200 + index * 150);

        // Animate score bar
        setTimeout(() => {
            const bar = card.querySelector('.score-bar-fill');
            bar.style.width = score + '%';
        }, 400 + index * 150);
    });
}

// =============================================
// Overall Analysis
// =============================================
function renderOverallAnalysis() {
    const analysisEl = document.getElementById('overall-analysis');
    const dimOrder = ['O', 'C', 'E', 'A', 'N'];
    const sorted = [...dimOrder].sort((a, b) => scores[b] - scores[a]);

    const top = sorted[0];
    const second = sorted[1];
    const low = sorted[sorted.length - 1];

    const topMeta = dimensionMeta[top];
    const secondMeta = dimensionMeta[second];
    const lowMeta = dimensionMeta[low];

    const topLevel = getLevel(scores[top]);
    const lowLevel = getLevel(scores[low]);

    let analysis = `<p>당신의 Big Five 성격 분석 결과, <strong>${topMeta.name}(${scores[top]}%)</strong>이(가) 가장 두드러진 특성으로 나타났으며, 그 다음으로 <strong>${secondMeta.name}(${scores[second]}%)</strong>이(가) 높은 수준을 보이고 있습니다.</p>`;

    analysis += `<p>${resultDescriptions[top][topLevel].description.split('.').slice(0, 2).join('.')}. 이러한 특성은 일상생활과 대인관계에서 중요한 역할을 합니다.</p>`;

    if (scores[low] < 40) {
        analysis += `<p>반면, <strong>${lowMeta.name}(${scores[low]}%)</strong>은(는) 상대적으로 낮은 수준을 보이고 있습니다. ${resultDescriptions[low][lowLevel].description.split('.').slice(0, 2).join('.')}. 이는 약점이 아닌 하나의 성격 특성으로, 상황에 따라 강점이 될 수 있습니다.</p>`;
    }

    analysis += `<p>성격의 각 차원은 독립적으로 기능하면서도 서로 상호작용하여 고유한 성격 프로필을 형성합니다. 모든 차원에서 높은 점수가 반드시 긍정적이거나, 낮은 점수가 반드시 부정적인 것은 아닙니다. 각자의 성격 특성은 특정 상황과 역할에서 고유한 강점을 발휘합니다.</p>`;

    analysisEl.innerHTML = analysis;
}

// =============================================
// Strengths & Growth
// =============================================
function renderStrengthsAndGrowth() {
    const dimOrder = ['O', 'C', 'E', 'A', 'N'];
    const sorted = [...dimOrder].sort((a, b) => scores[b] - scores[a]);

    // Strengths from top 3 dimensions
    const strengthsEl = document.getElementById('strengths-content');
    let strengthsHTML = '<ul>';
    sorted.slice(0, 3).forEach(dim => {
        const level = getLevel(scores[dim]);
        const desc = resultDescriptions[dim][level];
        desc.strengths.forEach(s => {
            strengthsHTML += `<li>${s}</li>`;
        });
    });
    strengthsHTML += '</ul>';
    strengthsEl.innerHTML = strengthsHTML;

    // Growth from bottom 2 and top areas
    const growthEl = document.getElementById('growth-content');
    let growthHTML = '<ul>';
    // Get growth items from all dimensions
    dimOrder.forEach(dim => {
        const level = getLevel(scores[dim]);
        const desc = resultDescriptions[dim][level];
        if (desc.growth && desc.growth.length > 0) {
            growthHTML += `<li>${desc.growth[0]}</li>`;
        }
    });
    growthHTML += '</ul>';
    growthEl.innerHTML = growthHTML;
}

// =============================================
// Reset Test
// =============================================
function resetTest() {
    currentQuestion = 0;
    answers = new Array(questions.length).fill(null);
    scores = {};

    // Reset chart visibility
    const canvas = document.getElementById('radar-chart');
    canvas.classList.remove('visible');

    showScreen('intro-screen');
}

// =============================================
// Keyboard Navigation
// =============================================
document.addEventListener('keydown', (e) => {
    const testScreen = document.getElementById('test-screen');
    if (!testScreen.classList.contains('active')) return;

    // Number keys 1-5
    if (e.key >= '1' && e.key <= '5') {
        selectAnswer(parseInt(e.key));
    }

    // Arrow keys
    if (e.key === 'ArrowRight' || e.key === 'Enter') {
        if (answers[currentQuestion] !== null) {
            nextQuestion();
        }
    }

    if (e.key === 'ArrowLeft') {
        prevQuestion();
    }
});

// =============================================
// Handle window resize for chart
// =============================================
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        const resultScreen = document.getElementById('result-screen');
        if (resultScreen.classList.contains('active')) {
            renderRadarChart();
        }
    }, 300);
});
