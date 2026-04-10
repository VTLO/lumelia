import React from 'react';

const Certifications: React.FC = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-[#2C2A26] text-[#F5F2EB]">
      <div className="max-w-[1800px] mx-auto">
        <div className="text-center mb-20">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8A29E] mb-4 block">Transparence & Qualité</span>
          <h2 className="text-3xl md:text-5xl font-serif mb-6 text-[#D4AF37]">Garanties & Conformité Légale</h2>
          <p className="text-[#A8A29E] max-w-2xl mx-auto font-light leading-relaxed">
            Nous nous engageons à respecter les normes les plus strictes de la bijouterie européenne pour vous garantir des créations sûres, éthiques et durables.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* REACH */}
          <div className="bg-[#363430] p-8 border border-[#433E38] hover:border-[#D4AF37] transition-colors duration-300">
            <h3 className="text-xl font-serif mb-4 text-[#F5F2EB]">Règlement Européen REACH</h3>
            <p className="text-sm text-[#A8A29E] mb-6 leading-relaxed">
              Réglemente l'utilisation des substances chimiques pour prévenir les risques de santé publique (allergies de contact, toxicité).
            </p>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between items-center border-b border-[#433E38] pb-3">
                <span className="font-medium text-red-400">Nickel</span>
                <span className="text-[#A8A29E] text-right">Max 0.5 µg/cm²/semaine</span>
              </div>
              <div className="flex justify-between items-center border-b border-[#433E38] pb-3">
                <span className="font-medium text-red-400">Plomb</span>
                <span className="text-[#A8A29E] text-right">Seuils stricts applicables</span>
              </div>
              <div className="flex justify-between items-center pb-2">
                <span className="font-medium text-red-400">Cadmium</span>
                <span className="text-[#A8A29E] text-right">Interdiction générale</span>
              </div>
            </div>
          </div>

          {/* DGCCRF & Appellations */}
          <div className="bg-[#363430] p-8 border border-[#433E38] hover:border-[#D4AF37] transition-colors duration-300">
            <h3 className="text-xl font-serif mb-6 text-[#F5F2EB]">Traçabilité & Appellations</h3>
            <div className="space-y-6 text-sm text-[#A8A29E] leading-relaxed">
              <div>
                <strong className="text-[#F5F2EB] block mb-1">Traçabilité & DGCCRF</strong>
                En tant que metteur sur le marché, le vendeur doit être en mesure de présenter aux agents de la DGCCRF les certificats de conformité matière fournis par ses grossistes et fournisseurs de composants.
              </div>
              <div className="pt-4 border-t border-[#433E38]">
                <strong className="text-[#F5F2EB] block mb-2">Règlementation des Appellations</strong>
                <ul className="list-disc pl-4 space-y-2">
                  <li>L'usage du terme "Or" pour des alliages inférieurs au titre de 375/1000 est strictement prohibé.</li>
                  <li>L'appellation "Plaqué Or" requiert obligatoirement un dépôt électrolytique d'une épaisseur minimale de 3 microns.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Droit de Rétractation */}
          <div className="bg-[#363430] p-8 border border-[#433E38] hover:border-[#D4AF37] transition-colors duration-300">
            <h3 className="text-xl font-serif mb-6 text-[#F5F2EB]">Le Droit de Rétractation</h3>
            <div className="space-y-6 text-sm leading-relaxed">
              <div className="bg-green-900/20 border border-green-800/50 p-4 rounded-sm">
                <strong className="text-green-400 block mb-1">Principe Général</strong>
                <span className="text-[#A8A29E]">Le consommateur dispose d'un délai légal de <strong className="text-[#F5F2EB]">14 jours calendaires</strong> pour retourner sa commande sans avoir à justifier de motif.</span>
              </div>
              <div className="bg-orange-900/20 border border-orange-800/50 p-4 rounded-sm">
                <strong className="text-orange-400 block mb-1">Exception Majeure en Bijouterie</strong>
                <span className="text-[#A8A29E]">Ce droit est <strong className="text-[#F5F2EB]">exclu</strong> pour les biens confectionnés selon les spécifications du consommateur ou nettement personnalisés (ex: gravures, tailles sur-mesure).</span>
              </div>
            </div>
          </div>

          {/* Mentions Légales, CGV & RGPD */}
          <div className="bg-[#363430] p-8 border border-[#433E38] lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-[#A8A29E]">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-[#F5F2EB]">
                <svg className="w-6 h-6 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                <strong className="text-base">Mentions Légales</strong>
              </div>
              <p className="leading-relaxed">Affichage obligatoire de l'identité, du SIRET, du siège social et des coordonnées de l'hébergeur en pied de page.</p>
            </div>
            
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-[#F5F2EB]">
                <svg className="w-6 h-6 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" /></svg>
                <strong className="text-base">CGV & Médiateur</strong>
              </div>
              <p className="leading-relaxed">Détail des tarifs, paiements, livraisons. Obligation d'indiquer les coordonnées d'un médiateur de la consommation agréé.</p>
            </div>
            
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-[#F5F2EB]">
                <svg className="w-6 h-6 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                <strong className="text-base">Données & RGPD</strong>
              </div>
              <p className="leading-relaxed">Mise en place d'une politique de confidentialité claire sur le traitement des données personnelles des clients.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
