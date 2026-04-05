package handler

type ErrorResponse struct {
	Error string `json:"error" example:"error message"`
}

type MenuResponse struct {
	ID       string  `json:"id" example:"550e8400-e29b-41d4-a716-446655440000"`
	Name     string  `json:"name" example:"Main Menu"`
	ParentID *string `json:"parent_id,omitempty" example:"550e8400-e29b-41d4-a716-446655440000"`
	Depth    int     `json:"depth" example:"0"`
	Order    int     `json:"order" example:"1"`
}

type MenuTreeNodeResponse struct {
	ID       string                  `json:"id" example:"550e8400-e29b-41d4-a716-446655440000"`
	Name     string                  `json:"name" example:"Main Menu"`
	Depth    int                     `json:"depth" example:"0"`
	Order    int                     `json:"order" example:"1"`
	Children []*MenuTreeNodeResponse `json:"children"`
}
