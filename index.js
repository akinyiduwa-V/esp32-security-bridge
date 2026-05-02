const express = require('express');
const { createClient } = require('@supabase/supabase-js');
const app = express();

app.use(express.json());

// These values will be set in the Render Dashboard later
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

// This is the endpoint your ESP32 will call
app.post('/log', async (req, res) => {
    const { status } = req.body;

    const { data, error } = await supabase
        .from('security_alerts') // Ensure this matches your Supabase table name
        .insert([{ status: status }]);

    if (error) {
        console.error('Error:', error);
        return res.status(500).json(error);
    }

    console.log('Success: Alert logged!');
    res.status(200).send('Logged Successfully');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

