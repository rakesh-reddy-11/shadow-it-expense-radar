const BrandStory = () => {
  return (
    <section className="py-20 lg:py-32 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div className="animate-fade-up">
            <span className="text-primary text-sm uppercase tracking-[0.3em] mb-4 block">
              Our Story
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Where Street Culture
              <br />
              <span className="text-gradient">Meets Luxury</span>
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Born in the urban landscape, TWIXES represents the fusion of contemporary 
                streetwear aesthetics with premium craftsmanship. We believe that style 
                shouldn't compromise quality.
              </p>
              <p>
                Every piece is meticulously designed to stand the test of time, using 
                sustainable materials and ethical manufacturing practices. Our commitment 
                is to create clothing that feels as good as it looks.
              </p>
            </div>
            <div className="mt-8 flex gap-12">
              <div>
                <div className="text-4xl font-bold text-primary">15K+</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider mt-1">
                  Happy Customers
                </div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider mt-1">
                  Sustainable
                </div>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider mt-1">
                  Countries
                </div>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <div className="aspect-square bg-gradient-to-br from-primary/20 to-primary/5 rounded-sm flex items-center justify-center">
              <div className="text-center">
                <span className="text-8xl md:text-9xl font-bold text-gradient opacity-30">
                  TX
                </span>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-primary/30 rounded-sm" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border-2 border-primary/20 rounded-sm" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
