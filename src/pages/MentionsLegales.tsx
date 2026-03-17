import { motion } from 'framer-motion';

export default function MentionsLegales() {
  return (
    <div className="py-32 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl md:text-5xl font-black text-ardoise mb-12 tracking-tight">Mentions Légales</h1>
        
        <div className="prose prose-lg prose-headings:text-ardoise prose-headings:font-bold prose-a:text-terre-cuite hover:prose-a:text-ardoise text-gray-700 max-w-none bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100">
          
          <h2 className="text-2xl mt-0">1. Éditeur du site</h2>
          <p>
            Le présent site internet, accessible à l'adresse <strong>www.couvreur-montauban.fr</strong> (ci-après le "Site"), est édité par :
          </p>
          <ul>
            <li><strong>Raison sociale :</strong> Couvreur Montauban SARL (Exemple)</li>
            <li><strong>Forme juridique :</strong> Société à Responsabilité Limitée (SARL)</li>
            <li><strong>Capital social :</strong> 10 000 €</li>
            <li><strong>Siège social :</strong> 123 Avenue de la Toiture, 82000 Montauban, France</li>
            <li><strong>Numéro SIRET :</strong> 123 456 789 00012</li>
            <li><strong>RCS :</strong> Montauban B 123 456 789</li>
            <li><strong>Numéro de TVA intracommunautaire :</strong> FR 12 123456789</li>
            <li><strong>Directeur de la publication :</strong> Jean Dupont, en qualité de Gérant</li>
            <li><strong>Contact :</strong> contact@couvreur-montauban.fr | 06 00 00 00 00</li>
          </ul>

          <h2>2. Hébergement du site</h2>
          <p>
            Le Site est hébergé par :
          </p>
          <ul>
            <li><strong>Nom de l'hébergeur :</strong> Vercel Inc.</li>
            <li><strong>Adresse :</strong> 340 S Lemon Ave #4133 Walnut, CA 91789, USA</li>
            <li><strong>Contact :</strong> privacy@vercel.com</li>
          </ul>

          <h2>3. Activité réglementée et Assurances</h2>
          <p>
            Conformément à la réglementation applicable aux artisans du bâtiment, l'entreprise Couvreur Montauban est couverte par les assurances obligatoires suivantes pour toutes ses interventions (couverture, charpente, zinguerie) :
          </p>
          <ul>
            <li><strong>Assurance Responsabilité Civile Professionnelle (RC Pro) :</strong> Souscrite auprès de MAAF Assurances (Contrat n° RCP-123456).</li>
            <li><strong>Assurance Garantie Décennale :</strong> Souscrite auprès de MAAF Assurances (Contrat n° DEC-123456). Cette assurance couvre la réparation des dommages qui se produisent après la réception des travaux (fin du chantier), pendant une durée de 10 ans.</li>
            <li><strong>Couverture géographique de l'assurance :</strong> France métropolitaine.</li>
          </ul>

          <h2>4. Propriété intellectuelle</h2>
          <p>
            L'ensemble de ce Site relève de la législation française et internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.
          </p>
          <p>
            La reproduction de tout ou partie de ce Site sur un support électronique quel qu'il soit est formellement interdite sauf autorisation expresse du directeur de la publication. Les marques et logos figurant sur le site sont des marques déposées.
          </p>

          <h2>5. Protection des données personnelles (RGPD)</h2>
          <p>
            Dans le cadre de l'utilisation du formulaire de contact et de demande de devis, l'entreprise Couvreur Montauban est amenée à collecter des données personnelles (nom, prénom, adresse email, numéro de téléphone, adresse postale).
          </p>
          <ul>
            <li><strong>Finalité :</strong> Ces données sont collectées dans le but exclusif de répondre à vos demandes de devis, de gérer la relation commerciale et de planifier les interventions.</li>
            <li><strong>Conservation :</strong> Les données sont conservées pendant une durée maximale de 3 ans après le dernier contact émanant du prospect, ou pendant la durée légale de conservation des documents comptables (10 ans) en cas de facturation.</li>
            <li><strong>Destinataires :</strong> Les données collectées sont destinées uniquement à l'entreprise Couvreur Montauban. Elles ne sont en aucun cas vendues ou cédées à des tiers.</li>
            <li><strong>Vos droits :</strong> Conformément à la loi "Informatique et Libertés" du 6 janvier 1978 modifiée et au Règlement Général sur la Protection des Données (RGPD), vous disposez d'un droit d'accès, de rectification, de suppression, de limitation et d'opposition aux données vous concernant. Pour exercer ce droit, veuillez nous contacter à l'adresse email : contact@couvreur-montauban.fr.</li>
          </ul>

          <h2>6. Cookies</h2>
          <p>
            Le Site utilise des cookies techniques strictement nécessaires à son bon fonctionnement. Aucun cookie de traçage publicitaire n'est utilisé sans votre consentement préalable. Vous pouvez configurer votre navigateur pour bloquer ces cookies, mais cela peut affecter votre expérience de navigation.
          </p>

          <h2>7. Litiges et Médiation de la consommation</h2>
          <p>
            En cas de litige entre le client et l'entreprise, ceux-ci s'efforceront de le résoudre à l'amiable (le client adressera une réclamation écrite auprès du professionnel).
          </p>
          <p>
            À défaut d'accord amiable ou en l'absence de réponse du professionnel dans un délai raisonnable d'un (1) mois, le client consommateur au sens de l'article L.133-4 du code de la consommation a la possibilité de saisir gratuitement, si un désaccord subsiste, le médiateur compétent inscrit sur la liste des médiateurs établie par la Commission d'évaluation et de contrôle de la médiation de la consommation en application de l'article L.615-1 du code de la consommation, à savoir :
          </p>
          <p>
            <strong>La Société Médiation Professionnelle</strong><br />
            www.mediateur-consommation-smp.fr<br />
            24 rue Albert de Mun - 33000 Bordeaux
          </p>

          <h2>8. Devis et Facturation</h2>
          <p>
            Les devis réalisés par Couvreur Montauban sont gratuits (sauf mention contraire explicite en cas de diagnostic complexe nécessitant une intervention lourde). La signature du devis avec la mention "Bon pour accord" et le versement de l'acompte prévu valent acceptation des conditions générales de vente et engagent les deux parties.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
