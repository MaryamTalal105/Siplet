const Sip = require('../models/sip')

// Controller functions
const index = async (req, res) => {
    const foundSips = await Sip.find()
    console.log(foundSips)
    res.render('sips/index.ejs', { sips : foundSips })
}

const showNewForm = (req, res) => {
    res.render('sips/new.ejs')
}

const create = async (req, res) => {
    if(req.body.image === ''){
        delete req.body.image
    }
    req.body.owner = req.session.user._id
    console.log(req.body)

    const createdSip = await Sip.create(req.body)
    console.log(createdSip)
    res.redirect('/sips')
}

const show = async (req, res) => {
    console.log(req.params.sipId)
    const foundSip = await Sip.findById(req.params.sipId).populate('owner','username').populate('comments.author', 'username')
    if (!foundSip) {
        return res.render('error.ejs', { message: 'Sip not found.' })
    }
    let userHasWishlisted = false
    if (req.session.user){
        userHasWishlisted = foundSip.wishlistedBy.includes(req.session.user._id)
    }
    console.log(foundSip)
    res.render('sips/show.ejs', { 
        sip: foundSip,
        userHasWishlisted: userHasWishlisted
    })
}


const edit = async (req, res) => {
    const foundSip = await Sip.findById(req.params.sipId)
    if (!foundSip) {
        return res.render('error.ejs', { message: 'Sip not found.' })
    }
    if(!foundSip.owner.equals(req.session.user._id)){
        return res.render('error.ejs', {message: 'Only the owner can do this.'})
    }
    res.render('sips/edit.ejs', { sip : foundSip})
}


const update = async (req, res) => {
    const foundSip = await Sip.findById(req.params.sipId)
    if (!foundSip) {
        return res.render('error.ejs', { message: 'Sip not found.' })
    }
    if (!foundSip.owner.equals(req.session.user._id)) {
        return res.render('error.ejs', { message: 'Only the owner can do this.' })
    }

    if(req.body.image === ''){
        delete req.body.image
    }

    await Sip.findByIdAndUpdate(req.params.sipId, req.body)
    res.redirect(`/sips/${req.params.sipId}`)
}

const deleteSip = async (req, res) => {
    const foundSip = await Sip.findById(req.params.sipId)
    if (!foundSip) {
        return res.render('error.ejs', { message: 'Sip not found.' })
    }
    if (!foundSip.owner.equals(req.session.user._id)) {
        return res.render('error.ejs', { message: 'Only the owner can do this.' })
    }
    await Sip.findByIdAndDelete(req.params.sipId)
    res.redirect('/sips')
}

const addToWishlist = async (req, res) => {
    const foundSip = await Sip.findById(req.params.sipId)

    if (!foundSip) {
        return res.render('error.ejs', { message: 'Sip not found.' })
    }

    foundSip.wishlistedBy.addToSet(req.session.user._id)

    await foundSip.save()

    res.redirect(`/sips/${req.params.sipId}`)
}

const removeFromWishlist = async (req, res) => {
    const foundSip = await Sip.findById(req.params.sipId)

    if (!foundSip) {
        return res.render('error.ejs', { message: 'Sip not found.' })
    }

    foundSip.wishlistedBy.pull(req.session.user._id)

    await foundSip.save()

    res.redirect(`/sips/${req.params.sipId}`)
}

const mySips = async (req, res) => {
    const foundSips = await Sip.find({owner: req.session.user._id})
    res.render('sips/mySips.ejs' , { sips: foundSips})
}


const wishlist = async (req,res) => {
    const foundSips = await Sip.find({wishlistedBy: req.session.user._id})
    
    res.render('sips/wishlist.ejs',{ sips : foundSips})
}

module.exports = {
    index,
    showNewForm,
    create,
    show,
    edit,
    update,
    deleteSip,
    addToWishlist,
    removeFromWishlist,
    mySips,
    wishlist
}