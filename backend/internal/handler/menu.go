package handler

import (
	"backend/internal/domain/service"
	"net/http"

	"github.com/gin-gonic/gin"
)

type MenuHandler struct {
	menuService service.MenuService
}

func NewMenuHandler(menuService service.MenuService) *MenuHandler {
	return &MenuHandler{menuService: menuService}
}

// CreateMenu godoc
// @Summary Create a new menu
// @Description Create a new menu item with optional parent
// @Tags Menu
// @Accept json
// @Produce json
// @Param menu body service.CreateMenuInput true "Menu data"
// @Success 201 {object} handler.MenuResponse
// @Failure 400 {object} handler.ErrorResponse "Invalid input"
// @Failure 500 {object} handler.ErrorResponse "Internal server error"
// @Router /api/menus [post]
func (h *MenuHandler) Create(c *gin.Context) {
	var input service.CreateMenuInput
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	menu, err := h.menuService.CreateMenu(c.Request.Context(), input)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, menu)
}

// GetMenuByID godoc
// @Summary Get menu by ID
// @Description Get a single menu item by its ID
// @Tags Menu
// @Accept json
// @Produce json
// @Param id path string true "Menu ID (UUID)"
// @Success 200 {object} handler.MenuResponse
// @Failure 404 {object} handler.ErrorResponse "Menu not found"
// @Failure 500 {object} handler.ErrorResponse "Internal server error"
// @Router /api/menus/{id} [get]
func (h *MenuHandler) GetByID(c *gin.Context) {
	id := c.Param("id")

	menu, err := h.menuService.GetMenuByID(c.Request.Context(), id)
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "menu not found"})
		return
	}

	c.JSON(http.StatusOK, menu)
}

// GetAllMenus godoc
// @Summary Get all menus
// @Description Get all menus as a hierarchical tree structure
// @Tags Menu
// @Accept json
// @Produce json
// @Success 200 {array} handler.MenuTreeNodeResponse
// @Failure 500 {object} handler.ErrorResponse "Internal server error"
// @Router /api/menus [get]
func (h *MenuHandler) GetAll(c *gin.Context) {
	menus, err := h.menuService.GetAllMenus(c.Request.Context())
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, menus)
}

// UpdateMenu godoc
// @Summary Update a menu
// @Description Update an existing menu item
// @Tags Menu
// @Accept json
// @Produce json
// @Param id path string true "Menu ID (UUID)"
// @Param menu body service.UpdateMenuInput true "Updated menu data"
// @Success 200 {object} handler.MenuResponse
// @Failure 400 {object} handler.ErrorResponse "Invalid input"
// @Failure 500 {object} handler.ErrorResponse "Internal server error"
// @Router /api/menus/{id} [put]
func (h *MenuHandler) Update(c *gin.Context) {
	id := c.Param("id")

	var input service.UpdateMenuInput
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	menu, err := h.menuService.UpdateMenu(c.Request.Context(), id, input)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, menu)
}

// DeleteMenu godoc
// @Summary Delete a menu
// @Description Delete a menu item by its ID (cascades to children)
// @Tags Menu
// @Accept json
// @Produce json
// @Param id path string true "Menu ID (UUID)"
// @Success 204 "No content"
// @Failure 500 {object} handler.ErrorResponse "Internal server error"
// @Router /api/menus/{id} [delete]
func (h *MenuHandler) Delete(c *gin.Context) {
	id := c.Param("id")

	if err := h.menuService.DeleteMenu(c.Request.Context(), id); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.Status(http.StatusNoContent)
}

// MoveMenu godoc
// @Summary Move a menu
// @Description Move a menu to a new parent and/or change its order
// @Tags Menu
// @Accept json
// @Produce json
// @Param id path string true "Menu ID (UUID)"
// @Param move body service.MenuMoveInput true "Move data (parent_id and order)"
// @Success 200 {object} handler.MenuResponse
// @Failure 400 {object} handler.ErrorResponse "Invalid input"
// @Failure 500 {object} handler.ErrorResponse "Internal server error"
// @Router /api/menus/{id}/move [patch]
func (h *MenuHandler) Move(c *gin.Context) {
	id := c.Param("id")

	var input service.MenuMoveInput
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	menu, err := h.menuService.MoveMenu(c.Request.Context(), id, input)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, menu)
}
