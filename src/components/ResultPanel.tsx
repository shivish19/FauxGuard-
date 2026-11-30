interface ResultPanelProps {
  /** Model score: probability that the image is FAKE (0 = authentic, 1 = manipulated). */
  fakeProbability: number;
}

export const ResultPanel = ({ fakeProbability }: ResultPanelProps) => {
  const isReal = fakeProbability < 0.5;

  // Confidence in the verdict we are actually showing (>= 50% by construction).
  const confidenceInVerdict = Math.max(fakeProbability, 1 - fakeProbability);
  const percentage = Math.round(confidenceInVerdict * 100);

  return (
    <div className="w-full max-w-2xl mx-auto mt-8 animate-scale-in">
      <div
        className={`glass-panel rounded-2xl p-12 text-center space-y-6 ${
          isReal
            ? 'border-[hsl(var(--real-glow))] shadow-[0_0_40px_rgba(0,255,179,0.3)]'
            : 'border-[hsl(var(--fake-glow))] shadow-[0_0_40px_rgba(255,77,109,0.3)] animate-pulse'
        }`}
        style={{
          background: isReal ? 'rgba(0,255,179,0.3)' : 'rgba(255,77,109,0.3)',
          backdropFilter: 'blur(16px)',
        }}
      >
        <div className="space-y-4">
          <h2
            className="text-6xl font-bold"
            style={{
              fontFamily: "'Poppins', 'Inter', sans-serif",
              color: isReal ? '#00ffb3' : '#ff4d6d',
              textShadow: isReal
                ? '0 0 20px rgba(0,255,179,0.5)'
                : '0 0 20px rgba(255,77,109,0.5)',
            }}
          >
            {isReal ? '✅ REAL' : '❌ FAKE'}
          </h2>

          <p
            className="text-lg text-muted-foreground animate-fade-in"
            style={{ animationDelay: '0.2s' }}
          >
            {percentage}% confidence this image is {isReal ? 'real' : 'a deepfake'}
          </p>
        </div>
      </div>
    </div>
  );
};
