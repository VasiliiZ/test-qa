import { BrowserRouter, Routes, Route } from "react-router-dom";
import { RequestsList } from "@pages/RequestsList";
import { RequestDetail } from "@pages/RequestDetail";
import { CreateRequest } from "@pages/CreateRequest";
import { Home } from "@pages/Home";
import { Container } from "@mui/material";

export const Router = () => {
  return (
    <BrowserRouter>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/requests" element={<RequestsList />} />
          <Route path="/requests/new" element={<CreateRequest />} />
          <Route path="/requests/:id" element={<RequestDetail />} />
          <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
};
