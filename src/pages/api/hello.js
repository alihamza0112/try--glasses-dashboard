// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

const handler = (req, res) => {
  res.status(200).json({ 
    status: 'success',
    message: 'Welcome to our API',
    version: '1.0.0'
  });
};

export default handler;
