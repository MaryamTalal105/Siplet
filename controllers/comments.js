const Sip = require('../models/sip')

const create = async (req, res) => {
const foundSip = await Sip.findById(req.params.sipId)
    if (!foundSip) {
        return res.render('error.ejs', { message: 'Sip not found.' })
    }
    
    req.body.author = req.session.user._id

    foundSip.comments.push(req.body)
    await foundSip.save()
    res.redirect(`/sips/${req.params.sipId}`)
}



module.exports = { create }