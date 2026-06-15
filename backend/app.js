const artisanRoutes = require('./routes/artisanRoutes');
const categoryRoutes = require('./routes/cateforyRoutes');
const specialityRoutes = require('./routes/specialityRoutes');
app.use('/api/artisans', artisanRoutes);
app.use('/api/specialities', specialityRoutes);
app.use('/api/categories', categoryRoutes);