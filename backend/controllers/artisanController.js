exports.getAllArtisans = async (req, res) => {
    try {
        const artisans = await artisanService.getAllArtisans();
        if (!artisan || artisans.length === 0) {
            return res.status(404).json({
                message: "Aucun artisan trouvé"
            });
        }
        res.status(200).json(artisans);
    } catch (error) {
        res.status(500).json({
            message: "Erreur serveur",
            error: error.message
        });
    }
};